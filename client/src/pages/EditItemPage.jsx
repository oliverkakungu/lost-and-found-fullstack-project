import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './FormPage.css';

const EditItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { api, user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    type: 'lost',
    title: '',
    description: '',
    category: 'Other',
    location_found: '',
    date_reported: '',
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/items/${id}`);
        if (user.id !== data.reported_by && user.role !== 'admin') {
            navigate('/');
            return;
        }
        setFormData({
          type: data.type,
          title: data.title,
          description: data.description,
          category: data.category,
          location_found: data.location_found,
          date_reported: new Date(data.date_reported).toISOString().split('T')[0],
        });
        if (data.image_url) {
            const imageUrl = `${import.meta.env.VITE_API_URL.replace('/api', '')}${data.image_url}`;
            setExistingImageUrl(imageUrl);
            setImagePreview(imageUrl);
        }
      } catch (err) {
        setError('Failed to fetch item data.');
        console.error(err);
      }
    };
    fetchItem();
  }, [id, api, user, navigate]);

  const { type, title, description, category, location_found, date_reported } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(existingImageUrl);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const submissionData = new FormData();
    submissionData.append('type', type);
    submissionData.append('title', title);
    submissionData.append('description', description);
    submissionData.append('category', category);
    submissionData.append('location_found', location_found);
    submissionData.append('date_reported', date_reported);
    if (image) {
      submissionData.append('image', image);
    }

    try {
      await api.put(`/items/${id}`, submissionData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate(`/item/${id}`);
    } catch (err) {
      setError('Failed to update item.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <h2>Edit Item</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Type</label>
          <select name="type" value={type} onChange={onChange}>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={description}
            onChange={onChange}
          ></textarea>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={category} onChange={onChange}>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
            <option value="Documents">Documents</option>
            <option value="Keys">Keys</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location_found"
            value={location_found}
            onChange={onChange}
          />
        </div>
        <div className="form-group">
          <label>Date Reported</label>
          <input
            type="date"
            name="date_reported"
            value={date_reported}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Image</label>
          <input type="file" name="image" onChange={onFileChange} />
          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="image-preview" />
          )}
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Updating...' : 'Update Item'}
        </button>
      </form>
    </div>
  );
};

export default EditItemPage;
