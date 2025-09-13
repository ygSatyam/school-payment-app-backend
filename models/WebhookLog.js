const mongoose = require('mongoose');

const webhookLogSchema = new mongoose.Schema({
  payload: Object,
  status: String,
  processed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('WebhookLog', webhookLogSchema);