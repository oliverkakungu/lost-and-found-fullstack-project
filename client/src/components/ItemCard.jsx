import React from 'react';
import { Link } from 'react-router-dom';
import './ItemCard.css';

const ItemCard = ({ item }) => {
  const placeholderImage = 'https://via.placeholder.com/300x200.png?text=No+Image';
  const imageUrl = item.image_url ? `${import.meta.env.VITE_API_URL.replace('/api', '')}${item.image_url}` : placeholderImage;

  return (
    <div className="item-card">
      <img src={imageUrl} alt={item.title} className="item-card-image" onError={(e) => { e.target.onerror = null; e.target.src=placeholderImage; }}/>
      <div className="item-card-content">
        <h3 className="item-card-title">{item.title}</h3>
        <p className="item-card-category">{item.category}</p>
        <p className="item-card-location">{item.location_found}</p>
        <p className="item-card-date">
          Reported on: {new Date(item.date_reported).toLocaleDateString()}
        </p>
        <span className={`item-card-status status-${item.status}`}>{item.status}</span>
        <Link to={`/item/${item.id}`} className="btn item-card-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;
