const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');

// Create product
router.post('/', ProductController.createProduct);

// Get product by ID
router.get('/:id', ProductController.getProduct);

// Get all products
router.get('/', ProductController.getAllProducts);

// Authenticate product
router.post('/:id/authenticate', ProductController.authenticateProduct);

// Update product status
router.put('/:id/status', ProductController.updateProductStatus);

module.exports = router;
