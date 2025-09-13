const Order = require('../models/Order');
const OrderStatus = require('../models/OrderStatus');
const WebhookLog = require('../models/WebhookLog');

exports.handleWebhook = async (req, res) => {
  try {
    const payload = req.body;
    
    // Log webhook
    const webhookLog = new WebhookLog({
      payload,
      status: 'received'
    });
    
    await webhookLog.save();
    
    // Find order by collect_id
    const order = await Order.findOne({ custom_order_id: payload.order_info.order_id });
    
    if (!order) {
      webhookLog.processed = false;
      webhookLog.status = 'order_not_found';
      await webhookLog.save();
      
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Update or create order status
    await OrderStatus.findOneAndUpdate(
      { collect_id: order._id },
      {
        order_amount: payload.order_info.order_amount,
        transaction_amount: payload.order_info.transaction_amount,
        payment_mode: payload.order_info.payment_mode,
        payment_details: payload.order_info.payment_details,
        bank_reference: payload.order_info.bank_reference,
        payment_message: payload.order_info.Payment_message,
        status: payload.order_info.status,
        error_message: payload.order_info.error_message,
        payment_time: new Date(payload.order_info.payment_time)
      },
      { upsert: true, new: true }
    );
    
    // Update webhook log as processed
    webhookLog.processed = true;
    webhookLog.status = 'processed';
    await webhookLog.save();
    
    res.status(200).json({ message: 'Webhook processed successfully' });
    
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ message: 'Webhook processing failed' });
  }
};