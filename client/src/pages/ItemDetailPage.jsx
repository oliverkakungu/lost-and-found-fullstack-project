import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './ItemDetailPage.css';

const ItemDetailPage = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, api } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/items/${id}`);
        setItem(data);
      } catch (err) {
        setError('Failed to fetch item details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id, api]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/items/${id}`);
        navigate('/');
      } catch (err) {
        setError('Failed to delete item.');
        console.error(err);
      }
    }
  };

  const handleResolve = async () => {
    if (window.confirm('Are you sure you want to mark this item as resolved?')) {
        try {
            const { data } = await api.patch(`/items/${id}/resolve`);
            setItem(data);
        } catch (err) {
            setError('Failed to resolve item.');
            console.error(err);
        }
    }
  };

  if (loading) return <div className="loading-spinner"></div>;
  if (error) return <p className="error-message">{error}</p>;
  if (!item) return <p>Item not found.</p>;

  const isOwner = user && user.id === item.reported_by;
  const isAdmin = user && user.role === 'admin';
  const canManage = isOwner || isAdmin;
  const placeholderImage = 'https://via.placeholder.com/600x400.png?text=No+Image';
  const imageUrl = item.image_url ? `${import.meta.env.VITE_API_URL.replace('/api', '')}${item.image_url}` : placeholderImage;


  return (
    <div className="item-detail-page">
      <div className="item-detail-header">
        <h1>{item.title}</h1>
        <span className={`item-detail-status status-${item.status}`}>{item.status}</span>
      </div>
      <div className="item-detail-content">
        <div className="item-detail-image-container">
            <img src={imageUrl} alt={item.title} className="item-detail-image" onError={(e) => { e.target.onerror = null; e.target.src=placeholderImage; }}/>
        </div>
        <div className="item-detail-info">
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Description:</strong> {item.description}</p>
          {item.location_found && <p><strong>Location:</strong> {item.location_found}</p>}
          <p><strong>Date Reported:</strong> {new Date(item.date_reported).toLocaleDateString()}</p>
          <p><strong>Reported By:</strong> {item.reporter_name || 'Anonymous'}</p>
          {user && <p><strong>Contact:</strong> {item.reporter_email}</p>}
          
          {canManage && (
            <div className="item-detail-actions">
              <Link to={`/edit/${id}`} className="btn">Edit</Link>
              <button onClick={handleDelete} className="btn btn-danger">Delete</button>
              {item.status === 'open' && (
                <button onClick={handleResolve} className="btn btn-success">Mark as Resolved</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetailPage;
