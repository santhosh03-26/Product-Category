# Product Catalog Management API

RESTful API for managing a product catalog with search, pagination, and MongoDB aggregation.

## Features

- ✅ CRUD operations for products
- ✅ Search by product name or category
- ✅ Pagination support
- ✅ MongoDB aggregation for analytics
- ✅ Input validation
- ✅ Security (Helmet, CORS, Rate Limiting)
- ✅ Price range filtering
- ✅ Sorting options

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
copy .env.example .env
```

3. Update MongoDB URI in `.env` file

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Products

- `POST /api/products` - Create a product
- `GET /api/products` - Get all products (with search & pagination)
- `GET /api/products/:id` - Get product by ID
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product (soft delete)

### Analytics (MongoDB Aggregation)

- `GET /api/products/stats/categories` - Category statistics
- `GET /api/products/stats/price-distribution` - Price distribution

## Query Parameters

### GET /api/products

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `search` - Search in name/description
- `category` - Filter by category
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (default: createdAt)
- `order` - Sort order: asc/desc (default: desc)

## Example Requests

### Create Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Laptop\",\"description\":\"High-performance laptop\",\"price\":999.99,\"category\":\"electronics\",\"stock\":50}"
```

### Search Products
```bash
curl "http://localhost:3000/api/products?search=laptop&page=1&limit=10"
```

### Filter by Category
```bash
curl "http://localhost:3000/api/products?category=electronics&minPrice=500&maxPrice=2000"
```

### Get Category Stats
```bash
curl http://localhost:3000/api/products/stats/categories
```

## Security Features

- Helmet.js for HTTP headers security
- CORS enabled
- Rate limiting (100 requests per 15 minutes)
- Input validation with express-validator
- MongoDB injection prevention

## Project Structure

```
├── config/
│   └── database.js       # MongoDB connection
├── controllers/
│   └── productController.js  # Business logic
├── middleware/
│   └── validator.js      # Input validation
├── models/
│   └── Product.js        # Product schema
├── routes/
│   └── productRoutes.js  # API routes
├── server.js             # Entry point
├── package.json
└── .env.example
```
