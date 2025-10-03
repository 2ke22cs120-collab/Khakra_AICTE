// Order model - Defines the schema for customer orders
const mongoose = require('mongoose');

// Define the Order schema
const orderSchema = new mongoose.Schema({
  // Array of items in the order
  items: [{
    // Reference to the Product model
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    // Quantity of this product
    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  }],
  // Customer's full name
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  // Customer's phone number
  phone: {
    type: String,
    required: true,
    trim: true
  },
  // Delivery address
  address: {
    type: String,
    required: true,
    trim: true
  }
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Export the Order model
module.exports = mongoose.model('Order', orderSchema);
