const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
// Simple test login endpoint
app.post('/test-login', async (req, res) => {
  const { email, password } = req.body;
  
  // Hardcoded test - replace with your actual logic
  if (email === 'admin@school.com' && password === 'password123') {
    res.json({ 
      success: true, 
      message: 'Test login worked!',
      token: 'test-jwt-token-here'
    });
  } else {
    res.status(400).json({ 
      success: false, 
      message: 'Invalid test credentials. Use admin@school.com / password123' 
    });
  }
});

// Import routes
const authRoutes = require('./routes/auth');
const paymentRoutes = require('./routes/payments');
const transactionRoutes = require('./routes/transactions');
const webhookRoutes = require('./routes/webhook');


// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/webhook', webhookRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;