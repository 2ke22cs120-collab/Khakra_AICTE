# Khakhra Business Backend

## Overview

This is a complete Node.js/Express backend API for a Khakhra (Indian crispy flatbread) e-commerce business. The application provides product catalog management and order processing capabilities. It uses MongoDB Atlas for data persistence and offers RESTful endpoints for fetching products, creating customer orders, and viewing all orders (admin).

**Status**: Fully functional and ready for React frontend integration

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Architecture

**Framework Choice: Express.js**
- **Problem**: Need a lightweight, flexible web server for handling API requests
- **Solution**: Express.js v5.x provides a minimal, unopinionated framework
- **Rationale**: Fast development, extensive middleware ecosystem, and excellent documentation
- **Trade-offs**: Requires manual setup of structure and conventions vs. opinionated frameworks like NestJS

**Runtime Environment: Node.js**
- Standard JavaScript runtime for server-side applications
- Asynchronous I/O model suitable for handling multiple concurrent requests
- Native support for JSON processing aligns well with REST API requirements

### Data Layer

**Database: MongoDB with Mongoose ODM**
- **Problem**: Need to store product catalog and customer orders with flexible schema
- **Solution**: MongoDB (NoSQL document database) with Mongoose for object modeling
- **Rationale**: 
  - Document-based storage naturally fits product and order data structures
  - Mongoose provides schema validation and relationship management
  - Flexible schema allows easy product attribute extensions
- **Trade-offs**: 
  - Pros: Fast development, flexible schema, good for read-heavy operations
  - Cons: Less strict data integrity than relational databases, requires careful relationship management

**Data Models**:

1. **Product Model** (`models/Product.js`)
   - Stores Khakhra product information (name, price, image)
   - Simple flat schema with automatic timestamps
   - Designed for catalog display and order reference

2. **Order Model** (`models/Order.js`)
   - Stores customer orders with embedded items array
   - References Product model using ObjectId relationships
   - Captures customer details (name, phone, address)
   - Embedded items pattern chosen over separate OrderItems collection for simpler queries

### API Architecture

**RESTful Endpoints**:
- `GET /products` - Retrieve all products from catalog
- `POST /order` - Create new customer order (implementation incomplete in provided code)

**Response Format**:
- Consistent JSON structure with `success`, `data`, and error handling
- Includes metadata like `count` for list responses

**Error Handling**:
- Try-catch blocks for async operations
- Appropriate HTTP status codes (500 for server errors)
- Descriptive error messages in responses

### Middleware Stack

1. **CORS** (`cors` package)
   - Enables cross-origin requests from frontend applications
   - Default configuration allows all origins

2. **JSON Body Parser** (`express.json()`)
   - Parses incoming JSON request bodies
   - Required for POST/PUT operations

### Development Tooling

**Environment Configuration**:
- `dotenv` for environment variable management
- Configurable MongoDB URI and PORT
- Defaults provided for local development

**Development Workflow**:
- `nodemon` for automatic server restart during development
- Separate `seed.js` script for database initialization with sample data
- NPM scripts: `start` (production), `dev` (development), `seed` (data seeding)

**Seeding Strategy**:
- `seed.js` provides 5 sample Khakhra products
- Clears existing data before seeding for clean state
- Uses Unsplash images for product visualization

## External Dependencies

### Core Dependencies

1. **express** (v5.1.0)
   - Web application framework
   - Handles HTTP routing and middleware

2. **mongoose** (v8.19.0)
   - MongoDB object modeling tool
   - Provides schema validation and database operations
   - Connection string: `MONGODB_URI` environment variable or `mongodb://localhost:27017/khakhra-business`

3. **cors** (v2.8.5)
   - Cross-Origin Resource Sharing middleware
   - Enables frontend-backend communication across different domains

4. **dotenv** (v17.2.3)
   - Environment variable loader
   - Manages configuration secrets and deployment-specific settings

### Development Dependencies

1. **nodemon** (v3.1.10)
   - Development server with auto-reload
   - Monitors file changes and restarts server automatically

### External Services

1. **MongoDB Database**
   - NoSQL document database
   - Connection configured via `MONGODB_URI` environment variable
   - Database name: `khakhra-business`
   - Local development default: `mongodb://localhost:27017`

2. **Unsplash CDN**
   - Image hosting for product photos
   - Used in seed data for product images
   - Format: `https://images.unsplash.com/photo-[id]?w=400&h=400&fit=crop`

### Environment Variables

Required configuration:
- `MONGODB_URI` - MongoDB connection string (optional, defaults to local)
- `PORT` - Server port (optional, defaults to 5000)