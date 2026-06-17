import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import './CreateProduct.css';

function CreateProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    manufacturer: '',
    manufacturingDate: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.manufacturer) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      await productService.createProduct({
        name: formData.name,
        manufacturer: formData.manufacturer,
        manufacturingDate: Math.floor(new Date(formData.manufacturingDate).getTime() / 1000)
      });
      
      // Navigate to dashboard after successful creation
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to create product');
      console.error('Error creating product:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-product">
      <div className="form-container">
        <h1>Create New Product</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="manufacturer">Manufacturer *</label>
            <input
              type="text"
              id="manufacturer"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              placeholder="Enter manufacturer name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="manufacturingDate">Manufacturing Date</label>
            <input
              type="date"
              id="manufacturingDate"
              name="manufacturingDate"
              value={formData.manufacturingDate}
              onChange={handleChange}
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProduct;
