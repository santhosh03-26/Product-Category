import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Stats.css';

function Stats() {
  const [stats, setStats] = useState([]);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    if (showStats) {
      fetchStats();
    }
  }, [showStats]);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/products/stats/categories');
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="stats-container">
      <button 
        className="stats-toggle"
        onClick={() => setShowStats(!showStats)}
      >
        📊 {showStats ? 'Hide' : 'Show'} Category Statistics
      </button>

      {showStats && stats.length > 0 && (
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <h4>{stat._id}</h4>
              <div className="stat-row">
                <span>Products:</span>
                <strong>{stat.count}</strong>
              </div>
              <div className="stat-row">
                <span>Avg Price:</span>
                <strong>${stat.avgPrice.toFixed(2)}</strong>
              </div>
              <div className="stat-row">
                <span>Price Range:</span>
                <strong>${stat.minPrice.toFixed(2)} - ${stat.maxPrice.toFixed(2)}</strong>
              </div>
              <div className="stat-row">
                <span>Total Stock:</span>
                <strong>{stat.totalStock}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Stats;
