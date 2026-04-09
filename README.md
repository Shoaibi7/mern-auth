# Express.js + MongoDB REST API

A production-ready REST API with full CRUD operations, pagination, filtering, error handling, and validation.

## 📁 Project Structure

```
rest-api/
├── src/
│   ├── app.js                        # Entry point
│   ├── models/
│   │   └── product.model.js          # Mongoose schema
│   ├── controllers/
│   │   └── product.controller.js     # CRUD logic
│   ├── routes/
│   │   └── product.routes.js         # Route definitions
│   └── middleware/
│       ├── validate.middleware.js    # Request validation
│       └── error.middleware.js       # Global error handling
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI
```

### 3. Run the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

## 📡 API Endpoints

### Base URL: `http://localhost:3000/api`

| Method | Endpoint             | Description           |
|--------|----------------------|-----------------------|
| GET    | `/products`          | Get all (paginated)   |
| POST   | `/products`          | Create a product      |
| GET    | `/products/:id`      | Get one by ID         |
| PUT    | `/products/:id`      | Full update           |
| PATCH  | `/products/:id`      | Partial update        |
| DELETE | `/products/:id`      | Delete one            |
| DELETE | `/products`          | Bulk delete           |

### Query Parameters (GET /products)

| Param      | Type    | Description                        | Example               |
|------------|---------|------------------------------------|-----------------------|
| `page`     | Number  | Page number (default: 1)           | `?page=2`             |
| `limit`    | Number  | Items per page (default: 10)       | `?limit=5`            |
| `category` | String  | Filter by category                 | `?category=electronics` |
| `search`   | String  | Full-text search on name           | `?search=phone`       |
| `sort`     | String  | Sort field (prefix `-` descending) | `?sort=-price`        |
| `isActive` | Boolean | Filter by active status            | `?isActive=true`      |

### Product Schema

```json
{
  "name":        "string (required, max 100)",
  "description": "string (optional, max 500)",
  "price":       "number (required, >= 0)",
  "category":    "electronics | clothing | food | books | sports | other",
  "stock":       "number (default: 0)",
  "isActive":    "boolean (default: true)"
}
```

## 🧪 cURL Examples

### Create a product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 999.99,
    "category": "electronics",
    "stock": 50
  }'
```

### Get all products (with filters)
```bash
curl "http://localhost:3000/api/products?page=1&limit=5&category=electronics&sort=-price"
```

### Get one product
```bash
curl http://localhost:3000/api/products/64abc123def456789012abcd
```

### Full update (PUT)
```bash
curl -X PUT http://localhost:3000/api/products/64abc123def456789012abcd \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15 Pro",
    "price": 1199.99,
    "category": "electronics",
    "stock": 30
  }'
```

### Partial update (PATCH)
```bash
curl -X PATCH http://localhost:3000/api/products/64abc123def456789012abcd \
  -H "Content-Type: application/json" \
  -d '{ "stock": 100 }'
```

### Delete one
```bash
curl -X DELETE http://localhost:3000/api/products/64abc123def456789012abcd
```

### Bulk delete
```bash
curl -X DELETE http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{ "ids": ["64abc...", "64def..."] }'
```

## ✅ Response Format

### Success
```json
{
  "success": true,
  "data": { ... },
  "pagination": { "total": 50, "page": 1, "limit": 10, "pages": 5 }
}
```

### Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["price must be a non-negative number"]
}
```

## 🔧 Features

- ✅ Full CRUD — GET, POST, PUT, PATCH, DELETE
- ✅ Pagination & filtering on list endpoint  
- ✅ Full-text search via MongoDB text index
- ✅ Input validation middleware (pre-controller)
- ✅ Global error handler (Mongoose errors, cast errors, duplicates)
- ✅ Security headers via Helmet
- ✅ CORS enabled
- ✅ Request logging via Morgan
- ✅ Bulk delete endpoint
- ✅ Environment-based config via dotenv
