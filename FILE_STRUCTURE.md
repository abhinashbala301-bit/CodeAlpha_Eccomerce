# 📁 Project Structure

## Complete File Organization

```
ecommerce-store/
│
├── 📦 Backend Files
│   ├── backend/
│   │   ├── 🔌 config/
│   │   │   └── db.js                 # MongoDB connection configuration
│   │   │
│   │   ├── 🎮 controllers/
│   │   │   ├── authController.js     # Register, Login, Get User logic
│   │   │   ├── productController.js  # Product listing, filtering, search
│   │   │   └── orderController.js    # Order creation and retrieval
│   │   │
│   │   ├── 🗄️  models/
│   │   │   ├── User.js               # User schema with password hashing
│   │   │   ├── Product.js            # Product schema with categories
│   │   │   └── Order.js              # Order schema with items
│   │   │
│   │   ├── 🔐 middleware/
│   │   │   └── auth.js               # JWT authentication middleware
│   │   │
│   │   └── 🛣️  routes/
│   │       ├── authRoutes.js         # /api/auth endpoints
│   │       ├── productRoutes.js      # /api/products endpoints
│   │       └── orderRoutes.js        # /api/orders endpoints
│   │
│   ├── 🎯 Frontend Files
│   ├── frontend/
│   │   ├── 🎨 css/
│   │   │   └── style.css             # Custom styling with Bootstrap
│   │   │
│   │   ├── 📁 images/                # Product images folder
│   │   │
│   │   ├── ⚙️  js/
│   │   │   ├── api.js                # API utility functions & cart management
│   │   │   ├── auth.js               # Login form handler
│   │   │   ├── cart.js               # Shopping cart logic
│   │   │   ├── checkout.js           # Checkout process
│   │   │   ├── main.js               # Home page functionality
│   │   │   ├── orders.js             # Order history display
│   │   │   ├── product-detail.js     # Product detail page logic
│   │   │   ├── products.js           # Products listing & filtering
│   │   │   └── register.js           # Registration form handler
│   │   │
│   │   ├── 📄 HTML Pages
│   │   ├── cart.html                 # Shopping cart page
│   │   ├── checkout.html             # Checkout page
│   │   ├── index.html                # Home page
│   │   ├── login.html                # Login page
│   │   ├── orders.html               # Order history page
│   │   ├── product-detail.html       # Product detail page
│   │   ├── products.html             # Products listing page
│   │   └── register.html             # Registration page
│   │
│   ├── 🚀 Root Configuration Files
│   ├── server.js                     # Main Express server setup
│   ├── seed-data.js                  # Database seeding script
│   ├── package.json                  # Project dependencies
│   ├── package-lock.json             # Locked dependency versions
│   ├── .env                          # Environment variables (local)
│   ├── .env.example                  # Environment variables template
│   ├── .gitignore                    # Git ignore rules
│   │
│   ├── 📚 Documentation Files
│   ├── README.md                     # Main project documentation
│   ├── QUICKSTART.md                 # Quick start guide
│   ├── API_DOCUMENTATION.md          # Complete API reference
│   └── FILE_STRUCTURE.md             # This file
```

## 📊 Detailed File Descriptions

### Backend Configuration

#### `backend/config/db.js`
- Establishes MongoDB connection
- Handles connection errors
- Uses Mongoose for ODM

#### `backend/models/User.js`
- User schema definition
- Email validation
- Password hashing middleware (bcryptjs)
- Password matching method

#### `backend/models/Product.js`
- Product schema with categories
- Stock management
- Rating and reviews
- Image URL storage

#### `backend/models/Order.js`
- Order schema with user reference
- Product items array
- Shipping address storage
- Order status tracking

### Backend Controllers

#### `backend/controllers/authController.js`
Functions:
- `register()` - Create new user account
- `login()` - Authenticate user and generate JWT
- `getMe()` - Retrieve current user profile

#### `backend/controllers/productController.js`
Functions:
- `getProducts()` - List all products with filters
- `getProduct()` - Get single product details
- `createProduct()` - Admin: Create new product
- `getCategories()` - List all categories

#### `backend/controllers/orderController.js`
Functions:
- `createOrder()` - Create and save new order
- `getOrders()` - Retrieve user's orders
- `getOrder()` - Get single order details

### Backend Middleware

#### `backend/middleware/auth.js`
- `protect()` - JWT validation middleware
- Extracts token from header
- Verifies token and sets userId

### Backend Routes

#### `backend/routes/authRoutes.js`
```
POST   /api/auth/register  - Register user
POST   /api/auth/login     - Login user
GET    /api/auth/me        - Get current user (Protected)
```

#### `backend/routes/productRoutes.js`
```
GET    /api/products                - Get all products
GET    /api/products/:id            - Get single product
GET    /api/products/categories/all - Get categories
POST   /api/products                - Create product (Protected)
```

#### `backend/routes/orderRoutes.js`
```
POST   /api/orders     - Create order (Protected)
GET    /api/orders     - Get user orders (Protected)
GET    /api/orders/:id - Get single order (Protected)
```

### Frontend HTML Pages

#### `frontend/index.html` - Home Page
- Hero section with call-to-action
- Featured products display
- Categories showcase
- Features section
- Footer with links

#### `frontend/products.html` - Products Listing
- Product grid display
- Category filter sidebar
- Search functionality
- Price range filter
- Sort options
- Add to cart buttons

#### `frontend/product-detail.html` - Product Detail
- Large product image
- Detailed description
- Price and availability
- Quantity selector
- Related products
- Stock information

#### `frontend/cart.html` - Shopping Cart
- Cart items table
- Quantity update controls
- Remove item buttons
- Order summary
- Checkout button
- Continue shopping link

#### `frontend/checkout.html` - Checkout Page
- Shipping address form
- Payment method selection
- Order review section
- Order summary sidebar
- Place order button

#### `frontend/login.html` - Login Page
- Email input field
- Password input field
- Login button
- Register link

#### `frontend/register.html` - Registration
- First name input
- Last name input
- Email input
- Phone input
- Password input
- Password confirmation
- Create account button

#### `frontend/orders.html` - Order History
- List of user orders
- Order items table
- Shipping address display
- Order status badges
- Total price display

### Frontend JavaScript Files

#### `frontend/js/api.js` - API Utilities
- API request handler
- Auth API methods
- Product API methods
- Order API methods
- Cart management functions
- Token & user management
- Message display utility
- Cart count updates

#### `frontend/js/auth.js` - Authentication
- Login form submission handler
- Error validation
- Token storage
- Redirect to home

#### `frontend/js/register.js` - Registration
- Registration form submission
- Password validation
- Account creation
- User storage
- Auto login

#### `frontend/js/main.js` - Home Page
- Load featured products
- Load categories
- Product card interactions
- Hover effects

#### `frontend/js/products.js` - Product Listing
- Load all products
- Apply filters (category, search, price)
- Sort products
- Display product cards
- Add to cart functionality

#### `frontend/js/product-detail.js` - Product Detail
- Load product details from URL param
- Get related products
- Add to cart with quantity
- Update page title

#### `frontend/js/cart.js` - Shopping Cart
- Display cart items
- Update quantities
- Remove items
- Calculate totals
- Clear cart function

#### `frontend/js/checkout.js` - Checkout
- Load cart items for review
- Fill shipping address
- Select payment method
- Submit order
- Clear cart after order

#### `frontend/js/orders.js` - Order History
- Load user orders from API
- Display order items
- Show shipping address
- Display order status
- Format dates and currency

### Frontend CSS

#### `frontend/css/style.css`
- CSS variables for colors
- Bootstrap customization
- Custom component styling
- Responsive design breakpoints
- Animation keyframes
- Hover effects
- Mobile styles
- Scrollbar styling

## 🔗 File Relationships

```
Entry Point: server.js
    ↓
Express App Setup
    ├── Routes
    │   ├── authRoutes ← authController ← User Model
    │   ├── productRoutes ← productController ← Product Model
    │   └── orderRoutes ← orderController ← Order Model
    │
    ├── Middleware
    │   └── auth.js (JWT verification)
    │
    └── Frontend (Static Files)
        ├── index.html ← main.js ← api.js
        ├── products.html ← products.js ← api.js
        ├── product-detail.html ← product-detail.js ← api.js
        ├── cart.html ← cart.js ← api.js
        ├── checkout.html ← checkout.js ← api.js
        ├── login.html ← auth.js ← api.js
        ├── register.html ← register.js ← api.js
        └── orders.html ← orders.js ← api.js
```

## 📦 Dependencies Explained

### Main Dependencies
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin requests

### Dev Dependencies
- **nodemon** - Auto-reload server on file changes

## 🚀 How to Navigate

1. **Start Development** → Run `npm run dev` (watches server.js)
2. **Access Frontend** → Open http://localhost:5000 in browser
3. **API Testing** → Use Postman or cURL with endpoints from API_DOCUMENTATION.md
4. **Database** → MongoDB collections: users, products, orders
5. **Data Seeding** → Run `node seed-data.js` to populate products

## 📝 Files Size Reference

```
Total Project Size: ~500KB (excluding node_modules)

Backend Code: ~50KB
- Models: ~15KB
- Controllers: ~25KB
- Routes: ~5KB
- Middleware: ~2KB
- Config: ~3KB

Frontend Code: ~250KB
- HTML Pages: ~80KB (8 pages)
- JavaScript: ~120KB (9 files)
- CSS: ~30KB
- Images: 20KB (placeholder URLs)

Documentation: ~200KB
- README.md: ~80KB
- API_DOCUMENTATION.md: ~70KB
- QUICKSTART.md: ~50KB
```

## 🎯 Key Concepts

### Authentication Flow
User → Register/Login → JWT Token → Store Token → Send with Requests → Protected Routes

### Shopping Flow
Browse → Add to Cart → View Cart → Checkout → Fill Address → Place Order → Confirmation

### Data Flow
Frontend Form → API Request → Controller → Model Operation → Database → Response → Frontend Display

## 🔄 Update Frequency

Files that change during development:
- `server.js` - Server logic
- `backend/controllers/*.js` - Business logic
- `frontend/js/*.js` - Client logic
- `frontend/css/style.css` - Styles

Files that rarely change:
- `backend/config/db.js` - Connection
- `backend/routes/*.js` - API routes
- `package.json` - Dependencies
- `frontend/*.html` - HTML structure

## 📚 Related Documentation

- `README.md` - Project overview
- `QUICKSTART.md` - Getting started
- `API_DOCUMENTATION.md` - API reference

---

**Happy Coding!** 🚀
