import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      setProducts(response.data.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      0: '#fbbf24', // MANUFACTURED
      1: '#3b82f6', // IN_TRANSIT
      2: '#10b981', // IN_WAREHOUSE
      3: '#8b5cf6', // DELIVERED
      4: '#ef4444'  // DAMAGED
    };
    return colors[status] || '#6b7280';
  };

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

  if (loading) {
    return <div className="dashboard"><div className="loading">Loading products...</div></div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Supply Chain Dashboard</h1>
        <Link to="/create" className="btn-primary">+ Add Product</Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {products.length === 0 ? (
        <div className="no-products">
          <p>No products tracked yet. Create one to get started!</p>
          <Link to="/create" className="btn-primary">Create First Product</Link>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className="product-card"
            >
              <div className="product-header">
                <h3>{product.name}</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(product.status) }}
                >
                  {getStatusLabel(product.status)}
                </span>
              </div>
              <div className="product-details">
                <p><strong>Manufacturer:</strong> {product.manufacturer}</p>
                <p><strong>Authenticated:</strong> {product.authenticated ? '✓ Yes' : '✗ No'}</p>
                <p><strong>Product ID:</strong> {product.id}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
