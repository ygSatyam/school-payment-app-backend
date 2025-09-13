require('dotenv').config();
const mongoose = require('mongoose');
const Order = require('./models/Order');
const OrderStatus = require('./models/OrderStatus');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const createSampleData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Order.deleteMany({});
    await OrderStatus.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create a test user
    const hashedPassword = await bcrypt.hash('password123', 12);
    const user = await User.create({
      email: 'admin@school.com',
      password: hashedPassword,
      school_id: process.env.SCHOOL_ID,
    });
    console.log('✅ Created test user');

    // Create sample orders
    const orders = await Order.insertMany([
      {
        school_id: process.env.SCHOOL_ID,
        trustee_id: user._id,
        student_info: {
          name: 'John Doe',
          id: 'STU001',
          email: 'john.doe@school.com'
        },
        gateway_name: 'PhonePe',
        custom_order_id: 'ORDER001'
      },
      {
        school_id: process.env.SCHOOL_ID,
        trustee_id: user._id,
        student_info: {
          name: 'Jane Smith',
          id: 'STU002',
          email: 'jane.smith@school.com'
        },
        gateway_name: 'Razorpay',
        custom_order_id: 'ORDER002'
      },
      {
        school_id: process.env.SCHOOL_ID,
        trustee_id: user._id,
        student_info: {
          name: 'Bob Johnson',
          id: 'STU003',
          email: 'bob.johnson@school.com'
        },
        gateway_name: 'Cashfree',
        custom_order_id: 'ORDER003'
      }
    ]);
    console.log('✅ Created sample orders');

    // Create sample order statuses
    await OrderStatus.insertMany([
      {
        collect_id: orders[0]._id,
        order_amount: 2000,
        transaction_amount: 2000,
        payment_mode: 'upi',
        payment_details: 'success@ybl',
        bank_reference: 'YESBNK222',
        payment_message: 'payment success',
        status: 'success',
        error_message: 'NA',
        payment_time: new Date('2024-01-15T10:30:00Z')
      },
      {
        collect_id: orders[1]._id,
        order_amount: 1500,
        transaction_amount: 1500,
        payment_mode: 'netbanking',
        payment_details: 'pending',
        bank_reference: 'HDFC333',
        payment_message: 'payment pending',
        status: 'pending',
        error_message: 'NA',
        payment_time: new Date('2024-01-16T14:45:00Z')
      },
      {
        collect_id: orders[2]._id,
        order_amount: 3000,
        transaction_amount: 0,
        payment_mode: 'card',
        payment_details: 'failed',
        bank_reference: 'ICICI444',
        payment_message: 'payment failed',
        status: 'failed',
        error_message: 'Insufficient funds',
        payment_time: new Date('2024-01-17T09:15:00Z')
      }
    ]);
    console.log('✅ Created sample order statuses');

    console.log('🎉 Sample data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating sample data:', error);
    process.exit(1);
  }
};

createSampleData();