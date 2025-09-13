// const axios = require('axios');
// const Order = require('../models/Order');
// const OrderStatus = require('../models/OrderStatus');
// const { signPaymentJWT } = require('../utils/jwtSign');

// exports.createPayment = async (req, res) => {
//   try {
//     const { amount, callback_url, student_info } = req.body;
    
//     // Create order in database
//     const order = new Order({
//       school_id: process.env.SCHOOL_ID,
//       trustee_id: req.user._id,
//       student_info,
//       gateway_name: 'Edviron'
//     });
    
//     await order.save();
    
//     // Generate JWT sign
//     const signPayload = {
//       school_id: process.env.SCHOOL_ID,
//       amount: amount.toString(),
//       callback_url
//     };
    
//     const sign = signPaymentJWT(signPayload);
    
//     // Call payment API
//     const paymentResponse = await axios.post(
//       'https://dev-vanilla.edviron.com/erp/create-collect-request',
//       {
//         school_id: process.env.SCHOOL_ID,
//         amount: amount.toString(),
//         callback_url,
//         sign
//       },
//       {
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${process.env.API_KEY}`
//         }
//       }
//     );
    
//     // Update order with collect_request_id
//     order.custom_order_id = paymentResponse.data.collect_request_id;
//     await order.save();
    
//     // Create initial order status
//     const orderStatus = new OrderStatus({
//       collect_id: order._id,
//       order_amount: amount,
//       status: 'initiated'
//     });
    
//     await orderStatus.save();
    
//     res.json({
//       payment_url: paymentResponse.data.Collect_request_url,
//       collect_request_id: paymentResponse.data.collect_request_id
//     });
    
//   } catch (error) {
//     console.error('Payment error:', error.response?.data || error.message);
//     res.status(500).json({ message: 'Payment creation failed' });
//   }
// };

// exports.checkPaymentStatus = async (req, res) => {
//   try {
//     const { custom_order_id } = req.params;
    
//     // Generate sign for status check
//     const signPayload = {
//       school_id: process.env.SCHOOL_ID,
//       collect_request_id: custom_order_id
//     };
    
//     const sign = signPaymentJWT(signPayload);
    
//     // Call status API
//     const statusResponse = await axios.get(
//       `https://dev-vanilla.edviron.com/erp/collect-request/${custom_order_id}?school_id=${process.env.SCHOOL_ID}&sign=${sign}`,
//       {
//         headers: {
//           'Authorization': `Bearer ${process.env.API_KEY}`
//         }
//       }
//     );
    
//     res.json(statusResponse.data);
    
//   } catch (error) {
//     console.error('Status check error:', error.response?.data || error.message);
//     res.status(500).json({ message: 'Status check failed' });
//   }
// };


const axios = require('axios');
const Order = require('../models/Order');
const OrderStatus = require('../models/OrderStatus');
const { signPaymentJWT } = require('../utils/jwtSign');

// Make sure these are functions, not objects
exports.createPayment = async (req, res) => {
  try {
    const { amount, callback_url, student_info } = req.body;
    
    // Your implementation here
    console.log('Create payment called');
    res.json({ message: 'Payment endpoint working' });
    
  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({ message: 'Payment creation failed' });
  }
};

exports.checkPaymentStatus = async (req, res) => {
  try {
    const { custom_order_id } = req.params;
    
    // Your implementation here
    console.log('Check status called for:', custom_order_id);
    res.json({ message: 'Status check endpoint working' });
    
  } catch (error) {
    console.error('Status check error:', error);
    res.status(500).json({ message: 'Status check failed' });
  }
};

// Remove any incorrect export statements like:
// module.exports = { createPayment, checkPaymentStatus }; // This would be wrong