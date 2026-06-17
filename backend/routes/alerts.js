const express = require('express');
const router = express.Router();
const AlertController = require('../controllers/alertController');

// Create alert
router.post('/', AlertController.createAlert);

// Get product alerts
router.get('/:productId', AlertController.getProductAlerts);

// Resolve alert
router.put('/:productId/:alertIndex/resolve', AlertController.resolveAlert);

module.exports = router;
