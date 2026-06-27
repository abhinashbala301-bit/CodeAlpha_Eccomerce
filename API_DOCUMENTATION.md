# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

---

### 2. Login User
Authenticate user and get JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

---

### 3. Get Current User
Get information about the logged-in user.

**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

---

## Product Endpoints

### 1. Get All Products
Retrieve all products with optional filtering and search.

**Endpoint:** `GET /products`

**Query Parameters:**
- `category` (optional): Filter by category (Electronics, Clothing, Books, Home, Sports)
- `search` (optional): Search by product name or description

**Examples:**
```
GET /products
GET /products?category=Electronics
GET /products?search=laptop
GET /products?category=Electronics&search=wireless
```

**Response (200):**
```json
{
  "success": true,
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Wireless Headphones",
      "description": "High-quality wireless headphones...",
      "price": 99.99,
      "category": "Electronics",
      "image": "https://via.placeholder.com/300",
      "stock": 50,
      "rating": 4.5,
      "reviews": 120
    },
    ...
  ]
}
```

---

### 2. Get Single Product
Retrieve details for a specific product.

**Endpoint:** `GET /products/:id`

**Parameters:**
- `id`: Product MongoDB ID

**Example:**
```
GET /products/507f1f77bcf86cd799439011
```

**Response (200):**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones...",
    "price": 99.99,
    "category": "Electronics",
    "image": "https://via.placeholder.com/300",
    "stock": 50,
    "rating": 4.5,
    "reviews": 120
  }
}
```

---

### 3. Get Categories
Get list of all available product categories.

**Endpoint:** `GET /products/categories/all`

**Response (200):**
```json
{
  "success": true,
  "categories": [
    "Electronics",
    "Clothing",
    "Books",
    "Home",
    "Sports"
  ]
}
```

---

### 4. Create Product (Admin)
Create a new product.

**Endpoint:** `POST /products`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Product description...",
  "price": 99.99,
  "category": "Electronics",
  "image": "https://via.placeholder.com/300",
  "stock": 100
}
```

**Response (201):**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "New Product",
    "description": "Product description...",
    "price": 99.99,
    "category": "Electronics",
    "image": "https://via.placeholder.com/300",
    "stock": 100,
    "rating": 0,
    "reviews": 0
  }
}
```

---

## Order Endpoints

### 1. Create Order
Place a new order.

**Endpoint:** `POST /orders`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "products": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "product": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "paymentMethod": "Credit Card"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order placed successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "user": "507f1f77bcf86cd799439011",
    "products": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "product": "507f1f77bcf86cd799439011",
        "name": "Wireless Headphones",
        "price": 99.99,
        "quantity": 2
      }
    ],
    "totalPrice": 199.98,
    "status": "Pending",
    "shippingAddress": {...},
    "paymentMethod": "Credit Card",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2. Get User Orders
Retrieve all orders for the logged-in user.

**Endpoint:** `GET /orders`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "orders": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "user": "507f1f77bcf86cd799439011",
      "products": [...],
      "totalPrice": 199.98,
      "status": "Pending",
      "shippingAddress": {...},
      "paymentMethod": "Credit Card",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    ...
  ]
}
```

---

### 3. Get Single Order
Retrieve details for a specific order.

**Endpoint:** `GET /orders/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id`: Order MongoDB ID

**Response (200):**
```json
{
  "success": true,
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "user": "507f1f77bcf86cd799439011",
    "products": [
      {
        "product": {...},
        "name": "Wireless Headphones",
        "price": 99.99,
        "quantity": 2
      }
    ],
    "totalPrice": 199.98,
    "status": "Processing",
    "shippingAddress": {...},
    "paymentMethod": "Credit Card",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:45:00Z"
  }
}
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### 403 - Forbidden
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Something went wrong"
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200  | OK - Request succeeded |
| 201  | Created - Resource created successfully |
| 400  | Bad Request - Invalid request data |
| 401  | Unauthorized - Authentication required |
| 403  | Forbidden - Access denied |
| 404  | Not Found - Resource not found |
| 500  | Server Error - Internal server error |

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products
```bash
curl http://localhost:5000/api/products
curl "http://localhost:5000/api/products?category=Electronics"
curl "http://localhost:5000/api/products?search=laptop"
```

### Create Order (Protected)
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "products": [{"product": "PRODUCT_ID", "quantity": 1}],
    "shippingAddress": {...},
    "paymentMethod": "COD"
  }'
```

---

## Testing with Postman

1. **Import Collection**: Use the provided Postman collection
2. **Set Variables**: Set `base_url` and `token` variables
3. **Run Requests**: Click on each request to test endpoints
4. **View Responses**: Check the response body and status code

---

## Rate Limiting

Currently, there is no rate limiting implemented. For production, consider adding:
- Express rate limiter
- API key authentication
- Request throttling

---

## Pagination

Future versions will include pagination:
```
GET /products?page=1&limit=10
```

---

## Filtering & Sorting

Current Filters:
- Category filter
- Search by name/description
- Price range (frontend only)

Future Enhancements:
- Advanced filtering by multiple criteria
- Sorting options (price, rating, date)
- Pagination support

---

## Webhook Events (Future)

Planned webhook events:
- Order created
- Order updated
- Payment received
- Cart abandoned

---

## Version Control

Current API Version: 1.0.0

Future versions will be available at:
```
/api/v2/products
/api/v2/orders
```

---

For more information and updates, visit the README.md file.
