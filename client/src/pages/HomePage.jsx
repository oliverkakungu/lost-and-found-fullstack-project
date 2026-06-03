import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ItemCard from '../components/ItemCard';
import './HomePage.css';

const HomePage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('lost');
  const [searchTerm, setSearchTerm] = useState('');
  const { api } = useContext(AuthContext);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      setError('');
      try {
        const params = { type: activeTab };
        if (searchTerm) {
          params.search = searchTerm;
        }
        const { data } = await api.get('/items', { params });
        setItems(data);
      } catch (err) {
        setError('Failed to fetch items. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [activeTab, searchTerm, api]);

  return (
    <div className="homepage">
      <header className="hero-section">
        <h1>Welcome to ZUT Lost & Found</h1>
        <p>The one-stop platform to report and find lost items on campus.</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for items by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'lost' ? 'active' : ''}`}
          onClick={() => setActiveTab('lost')}
        >
          Lost Items
        </button>
        <button
          className={`tab-btn ${activeTab === 'found' ? 'active' : ''}`}
          onClick={() => setActiveTab('found')}
        >
          Found Items
        </button>
      </div>

      {loading && <div className="loading-spinner"></div>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="items-grid">
          {items.length > 0 ? (
            items.map((item) => <ItemCard key={item.id} item={item} />)
          ) : (
            <p>No {activeTab} items found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default HomePage;
