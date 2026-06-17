import React, { useState, useEffect } from 'react';
import { productService, alertService } from '../services/api';
import './Alerts.css';

function Alerts() {
  const [allAlerts, setAllAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, active, resolved

  useEffect(() => {
    fetchAllAlerts();
  }, []);

  const fetchAllAlerts = async () => {
    try {
      setLoading(true);
      const productsRes = await productService.getAllProducts();
      const products = productsRes.data.data;

      const alertsMap = [];
      for (const product of products) {
        try {
          const alertsRes = await alertService.getProductAlerts(product.id);
          const alerts = alertsRes.data.data;
          alerts.forEach(alert => {
            alertsMap.push({
              ...alert,
              productId: product.id,
              productName: product.name
            });
          });
        } catch (err) {
          console.error(`Error fetching alerts for product ${product.id}:`, err);
        }
      }

      setAllAlerts(alertsMap.sort((a, b) => b.createdAt - a.createdAt));
    } catch (err) {
      setError(err.message);
      console.error('Error fetching alerts:', err);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredAlerts = () => {
    switch(filter) {
      case 'active':
        return allAlerts.filter(a => !a.resolved);
      case 'resolved':
        return allAlerts.filter(a => a.resolved);
      default:
        return allAlerts;
    }
  };

  const getAlertColor = (alertType) => {
    const colors = {
      'DELAY': '#f59e0b',
      'DEVIATION': '#ef4444',
      'DAMAGE': '#dc2626'
    };
    return colors[alertType] || '#6b7280';
  };

  const filteredAlerts = getFilteredAlerts();
  const activeCount = allAlerts.filter(a => !a.resolved).length;
  const resolvedCount = allAlerts.filter(a => a.resolved).length;

  if (loading) return <div className="alerts-page"><div className="loading">Loading alerts...</div></div>;

  return (
    <div className="alerts-page">
      <h1>System Alerts</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="alerts-stats">
        <div className="stat">
          <div className="stat-value">{allAlerts.length}</div>
          <div className="stat-label">Total Alerts</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ color: '#f59e0b' }}>{activeCount}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ color: '#10b981' }}>{resolvedCount}</div>
          <div className="stat-label">Resolved</div>
        </div>
      </div>

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Alerts
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
          onClick={() => setFilter('resolved')}
        >
          Resolved
        </button>
      </div>

      {filteredAlerts.length === 0 ? (
        <div className="no-alerts">
          <p>No {filter !== 'all' ? filter : ''} alerts</p>
        </div>
      ) : (
        <div className="alerts-list">
          {filteredAlerts.map((alert, idx) => (
            <div 
              key={idx}
              className={`alert-item ${alert.resolved ? 'resolved' : 'active'}`}
            >
              <div className="alert-icon">
                <span 
                  style={{ backgroundColor: getAlertColor(alert.alertType) }}
                >
                  ⚠️
                </span>
              </div>
              <div className="alert-content">
                <div className="alert-header">
                  <h3>{alert.productName}</h3>
                  <span 
                    className="alert-type"
                    style={{ backgroundColor: getAlertColor(alert.alertType) }}
                  >
                    {alert.alertType}
                  </span>
                </div>
                <p className="alert-message">{alert.message}</p>
                <div className="alert-footer">
                  <span className="product-id">Product #{alert.productId}</span>
                  <span className="timestamp">
                    {new Date(alert.createdAt * 1000).toLocaleString()}
                  </span>
                  {alert.resolved && <span className="resolved-label">✓ Resolved</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Alerts;
