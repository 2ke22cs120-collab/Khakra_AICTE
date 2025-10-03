// Seed script to populate the database with sample Khakhra products
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/khakhra-business';

// Sample Khakhra products
const sampleProducts = [
  {
    name: 'Masala Khakhra',
    price: 80,
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=400&fit=crop'
  },
  {
    name: 'Methi Khakhra',
    price: 75,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop'
  },
  {
    name: 'Jeera Khakhra',
    price: 70,
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop'
  },
  {
    name: 'Multigrain Khakhra',
    price: 90,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop'
  },
  {
    name: 'Diet Khakhra',
    price: 85,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=400&fit=crop'
  }
];

// Connect to MongoDB and seed data
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connected successfully');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${insertedProducts.length} products:`);
    insertedProducts.forEach(product => {
      console.log(`   - ${product.name}: ₹${product.price}`);
    });

    // Close connection
    await mongoose.connection.close();
    console.log('📡 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
