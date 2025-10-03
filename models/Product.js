// Product model - Defines the schema for Khakhra products
const mongoose = require('mongoose');

// Define the Product schema
const productSchema = new mongoose.Schema({
  // Product name (e.g., "Masala Khakhra")
  name: {
    type: String,
    required: true,
    trim: true
  },
  // Product price in rupees
  price: {
    type: Number,
    required: true,
    min: 0
  },
  // Product image URL
  image: {
    type: String,
    required: true
  }
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Export the Product model
module.exports = mongoose.model('Product', productSchema);
