const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

router.post('/', alertController.createAlert);
router.get('/', alertController.getAlerts);
router.get('/:alertId', alertController.getAlertById);
router.patch('/:alertId', alertController.updateAlertStatus);

module.exports = router;
