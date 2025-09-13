const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  school_id: {
    type: String,
    required: true
  },
  trustee_id: {
    type: String,
    required: true
  },
  student_info: {
    name: String,
    id: String,
    email: String
  },
  gateway_name: String,
  custom_order_id: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);