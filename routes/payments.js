const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Import controller functions correctly
const paymentController = require('../controllers/paymentController');

// Make sure you're passing the function, not the object
router.post('/create-payment', auth, paymentController.createPayment);
router.get('/check-status/:custom_order_id', auth, paymentController.checkPaymentStatus);

module.exports = router;