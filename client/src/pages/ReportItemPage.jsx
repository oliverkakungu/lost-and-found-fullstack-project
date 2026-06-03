import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './FormPage.css';

const ReportItemPage = () => {
  const [formData, setFormData] = useState({
    type: 'lost',
    title: '',
    description: '',
    category: 'Other',
    location_found: '',
    date_reported: new Date().toISOString().split('T')[0],
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { api } = useContext(AuthContext);
  const navigate = useNavigate();

  const { type, title, description, category, location_found, date_reported } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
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
      const { data } = await api.post('/items', submissionData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate(`/item/${data.id}`);
    } catch (err) {
      setError('Failed to report item. Please check your input.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <h2>Report a Lost or Found Item</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>I have...</label>
          <select name="type" value={type} onChange={onChange}>
            <option value="lost">Lost an Item</option>
            <option value="found">Found an Item</option>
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
          <label>Date</label>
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
          {loading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
};

export default ReportItemPage;
