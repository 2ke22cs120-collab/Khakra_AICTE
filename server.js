// Main server file for Khakhra Business Backend
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import models
const Product = require('./models/Product');
const Order = require('./models/Order');

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/khakhra-business';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ============================================
// API ENDPOINTS
// ============================================

// GET /products - Fetch all products
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

// POST /order - Create a new order
app.post('/order', async (req, res) => {
  try {
    const { items, customerName, phone, address } = req.body;

    // Validate required fields
    if (!items || !customerName || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: items, customerName, phone, address'
      });
    }

    // Create new order
    const newOrder = new Order({
      items,
      customerName,
      phone,
      address
    });

    // Save order to database
    const savedOrder = await newOrder.save();
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: savedOrder
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
});

// GET /orders - Fetch all orders (Admin view)
app.get('/orders', async (req, res) => {
  try {
    // Populate product details in the order items
    const orders = await Order.find().populate('items.product');
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Khakhra Business API',
    endpoints: {
      products: 'GET /products',
      createOrder: 'POST /order',
      allOrders: 'GET /orders'
    }
  });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
});
