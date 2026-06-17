import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService, locationService, alertService } from '../services/api';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [locations, setLocations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('details');

  const fetchProductData = useCallback(async () => {
    try {
      setLoading(true);
      const [productRes, locationsRes, alertsRes] = await Promise.all([
        productService.getProduct(id),
        locationService.getProductLocations(id),
        alertService.getProductAlerts(id)
      ]);

      setProduct(productRes.data.data);
      setLocations(locationsRes.data.data);
      setAlerts(alertsRes.data.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching product data:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProductData();
  }, [fetchProductData]);

  const getStatusLabel = (status) => {
    const labels = {
      0: 'Manufactured',
      1: 'In Transit',
      2: 'In Warehouse',
      3: 'Delivered',
      4: 'Damaged'
    };
    return labels[status] || 'Unknown';
  };

  if (loading) return <div className="loading">Loading product details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!product) return <div className="error-message">Product not found</div>;

  return (
    <div className="product-detail">
      <button className="btn-back" onClick={() => navigate('/')}>← Back to Dashboard</button>

      <div className="detail-header">
        <h1>{product.name}</h1>
        <div className="header-info">
          <span className="badge">{getStatusLabel(product.status)}</span>
          {product.authenticated && <span className="badge verified">✓ Authenticated</span>}
        </div>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => setActiveTab('details')}
        >
          Details
        </button>
        <button 
          className={`tab ${activeTab === 'locations' ? 'active' : ''}`}
          onClick={() => setActiveTab('locations')}
        >
          Tracking ({locations.length})
        </button>
        <button 
          className={`tab ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          Alerts ({alerts.filter(a => !a.resolved).length})
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'details' && (
          <div className="details-section">
            <div className="detail-grid">
              <div className="detail-item">
                <span className="label">Product ID</span>
                <span className="value">{product.id}</span>
              </div>
              <div className="detail-item">
                <span className="label">Manufacturer</span>
                <span className="value">{product.manufacturer}</span>
              </div>
              <div className="detail-item">
                <span className="label">Manufacturing Date</span>
                <span className="value">
                  {new Date(product.manufacturingDate * 1000).toLocaleDateString()}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Status</span>
                <span className="value">{getStatusLabel(product.status)}</span>
              </div>
              <div className="detail-item">
                <span className="label">Authenticated</span>
                <span className="value">{product.authenticated ? 'Yes' : 'No'}</span>
              </div>
              <div className="detail-item">
                <span className="label">Created At</span>
                <span className="value">
                  {new Date(product.createdAt * 1000).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'locations' && (
          <div className="locations-section">
            {locations.length === 0 ? (
              <p className="empty-message">No location records yet</p>
            ) : (
              <div className="locations-list">
                {locations.map((location, idx) => (
                  <div key={idx} className="location-item">
                    <div className="location-header">
                      <h4>{location.locationName}</h4>
                      <span className="timestamp">
                        {new Date(location.timestamp * 1000).toLocaleString()}
                      </span>
                    </div>
                    <p className="coordinates">
                      📍 Lat: {location.latitude}, Lng: {location.longitude}
                    </p>
                    <p className="recorded-by">Recorded by: {location.recordedBy}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="alerts-section">
            {alerts.length === 0 ? (
              <p className="empty-message">No alerts</p>
            ) : (
              <div className="alerts-list">
                {alerts.map((alert, idx) => (
                  <div 
                    key={idx} 
                    className={`alert-item ${alert.resolved ? 'resolved' : 'active'}`}
                  >
                    <div className="alert-header">
                      <h4>{alert.alertType}</h4>
                      <span className={`status-label ${alert.resolved ? 'resolved' : ''}`}>
                        {alert.resolved ? 'Resolved' : 'Active'}
                      </span>
                    </div>
                    <p className="alert-message">{alert.message}</p>
                    <span className="timestamp">
                      {new Date(alert.createdAt * 1000).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
