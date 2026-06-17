const express = require('express');
const router = express.Router();
const LocationController = require('../controllers/locationController');

// Record location
router.post('/', LocationController.recordLocation);

// Get product locations
router.get('/:productId', LocationController.getProductLocations);

module.exports = router;
