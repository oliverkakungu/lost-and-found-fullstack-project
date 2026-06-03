const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// GET all items
router.get('/', async (req, res) => {
  const { type, search } = req.query;
  let query = 'SELECT i.*, u.name as reporter_name, u.email as reporter_email FROM items i LEFT JOIN users u ON i.reported_by = u.id';
  const queryParams = [];

  if (type) {
    queryParams.push(type);
    query += ` WHERE i.type = $${queryParams.length}`;
  }

  if (search) {
    queryParams.push(`%${search}%`);
    query += (type ? ' AND' : ' WHERE') + ` (i.title ILIKE $${queryParams.length} OR i.description ILIKE $${queryParams.length})`;
  }
  
  query += ' ORDER BY i.created_at DESC';

  try {
    const { rows } = await db.query(query, queryParams);
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// GET single item
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT i.*, u.name as reporter_name, u.email as reporter_email FROM items i LEFT JOIN users u ON i.reported_by = u.id WHERE i.id = $1', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Item not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// POST new item
router.post('/', [auth, upload.single('image')], async (req, res) => {
  const { type, title, description, category, location_found, date_reported } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const { rows } = await db.query(
      'INSERT INTO items (type, title, description, category, location_found, date_reported, image_url, reported_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [type, title, description, category, location_found, date_reported, imageUrl, req.user.id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// PUT update item
router.put('/:id', [auth, upload.single('image')], async (req, res) => {
    const { id } = req.params;
    const { type, title, description, category, location_found, date_reported } = req.body;

    try {
        const itemResult = await db.query('SELECT * FROM items WHERE id = $1', [id]);
        if (itemResult.rows.length === 0) {
            return res.status(404).json({ msg: 'Item not found' });
        }

        const item = itemResult.rows[0];
        if (item.reported_by !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        let imageUrl = item.image_url;
        if (req.file) {
            imageUrl = `/uploads/${req.file.filename}`;
        }

        const { rows } = await db.query(
            `UPDATE items SET 
                type = $1, 
                title = $2, 
                description = $3, 
                category = $4, 
                location_found = $5, 
                date_reported = $6, 
                image_url = $7
            WHERE id = $8 RETURNING *`,
            [type, title, description, category, location_found, date_reported, imageUrl, id]
        );

        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// DELETE item
router.delete('/:id', auth, async (req, res) => {
  try {
    const itemResult = await db.query('SELECT * FROM items WHERE id = $1', [req.params.id]);
    if (itemResult.rows.length === 0) {
      return res.status(404).json({ msg: 'Item not found' });
    }

    const item = itemResult.rows[0];
    if (item.reported_by !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await db.query('DELETE FROM items WHERE id = $1', [req.params.id]);
    res.json({ msg: 'Item removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// PATCH resolve item
router.patch('/:id/resolve', auth, async (req, res) => {
  try {
    const itemResult = await db.query('SELECT * FROM items WHERE id = $1', [req.params.id]);
    if (itemResult.rows.length === 0) {
      return res.status(404).json({ msg: 'Item not found' });
    }
    
    const item = itemResult.rows[0];
    if (item.reported_by !== req.user.id && req.user.role !== 'admin') {
        return res.status(401).json({ msg: 'User not authorized' });
    }

    const { rows } = await db.query(
      "UPDATE items SET status = 'resolved' WHERE id = $1 RETURNING *",
      [req.params.id]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
