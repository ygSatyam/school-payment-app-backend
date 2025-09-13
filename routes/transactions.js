const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getAllTransactions,
  getTransactionsBySchool,
  getTransactionStatus
} = require('../controllers/transactionController');

router.get('/', auth, getAllTransactions);
router.get('/school/:schoolId', auth, getTransactionsBySchool);
router.get('/transaction-status/:custom_order_id', auth, getTransactionStatus);

module.exports = router;