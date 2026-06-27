# CodeAlpha Store - Full-Stack E-Commerce Application

A complete full-stack e-commerce application built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. This application includes user authentication, product management, shopping cart functionality, and order processing.

## 🚀 Features

### User Authentication
- User registration with email verification
- User login with JWT authentication
- Secure password hashing using bcryptjs
- Profile management
- Session management

### Product Management
- Browse all products with pagination
- View detailed product information
- Search products by name or description
- Filter products by category
- Display product ratings and reviews
- Filter by price range
- Sort products by various criteria

### Shopping Cart
- Add products to cart
- Update product quantities
- Remove products from cart
- Persistent cart storage (Local Storage)
- Real-time cart total calculation
- Cart item count display

### Order Processing
- Secure checkout process
- Shipping address management
- Multiple payment methods support
- Order confirmation
- Order history tracking
- Order status updates

### Modern UI/UX
- Responsive Bootstrap 5 design
- Mobile-friendly interface
- Professional product cards
- Intuitive navigation
- Modern color scheme
- Smooth animations and transitions

## 📋 Project Structure

```
ecommerce-store/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── models/
│   │   ├── User.js            # User model schema
│   │   ├── Product.js         # Product model schema
│   │   └── Order.js           # Order model schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   └── middleware/
│       └── auth.js            # JWT authentication middleware
├── frontend/
│   ├── css/
│   │   └── style.css          # Custom styles
│   ├── js/
│   │   ├── api.js             # API utility functions
│   │   ├── main.js            # Home page logic
│   │   ├── products.js        # Products page logic
│   │   ├── product-detail.js
│   │   ├── cart.js            # Shopping cart logic
│   │   ├── checkout.js        # Checkout logic
│   │   ├── auth.js            # Authentication logic
│   │   ├── register.js        # Registration logic
│   │   └── orders.js          # Order history logic
│   ├── images/                # Product images folder
│   ├── index.html             # Home page
│   ├── products.html          # Products page
│   ├── product-detail.html    # Product detail page
│   ├── cart.html              # Shopping cart page
│   ├── checkout.html          # Checkout page
│   ├── login.html             # Login page
│   ├── register.html          # Registration page
│   └── orders.html            # Order history page
├── server.js                  # Main Express server
├── package.json               # Dependencies
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore file
└── README.md                  # This file
```

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Frontend
- **HTML5** - Markup language
- **CSS3** - Styling with custom animations
- **Bootstrap 5** - CSS framework
- **Vanilla JavaScript** - Client-side logic
- **LocalStorage** - Client-side cart storage

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14.0.0 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

3. **Configure .env file:**
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce-store
   JWT_SECRET=your_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   ```bash
   # On Windows
   mongod
   
   # On Mac/Linux
   sudo service mongod start
   ```

5. **Run development server:**
   ```bash
   npm run dev
   ```
   
   Or for production:
   ```bash
   npm start
   ```

The server will run on `http://localhost:5000`

### Frontend Access

The frontend is automatically served by the Express server. Access the application at:
- **Home**: `http://localhost:5000`
- **Products**: `http://localhost:5000/products`
- **Cart**: `http://localhost:5000/cart`
- **Checkout**: `http://localhost:5000/checkout`
- **Login**: `http://localhost:5000/login`
- **Register**: `http://localhost:5000/register`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/all` - Get all categories
- `POST /api/products` - Create product (Protected)

### Orders
- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)

## 🗄 Database Models

### User Schema
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Schema
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  stock: Number,
  rating: Number,
  reviews: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Schema
```javascript
{
  user: ObjectId (reference to User),
  products: [{
    product: ObjectId,
    name: String,
    price: Number,
    quantity: Number
  }],
  totalPrice: Number,
  status: String,
  shippingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication Flow

1. User registers with email and password
2. Password is hashed using bcryptjs
3. User login with credentials
4. Server validates credentials and generates JWT token
5. Token stored in LocalStorage (frontend)
6. Protected routes check for valid token
7. Token sent in Authorization header: `Bearer <token>`

## 🛒 Shopping Cart Flow

1. User adds product to cart
2. Cart stored in browser LocalStorage
3. Cart persists across sessions
4. User can update quantities or remove items
5. Cart total calculated automatically
6. During checkout, cart items converted to order
7. Cart cleared after successful order

## 💳 Order Processing Flow

1. User adds items to cart
2. User clicks checkout
3. User fills shipping address
4. User selects payment method
5. Order created in database
6. Product stock updated
7. Order confirmation sent
8. Order visible in order history

## 🎨 Styling & UI

- **Color Scheme**: Purple gradient (#667eea to #764ba2)
- **Typography**: Segoe UI, modern and clean
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions and hover effects
- **Components**: Bootstrap 5 components with custom styling

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Desktop: 1200px and up
- Tablet: 768px to 1199px
- Mobile: Below 768px

## 🚀 Performance Features

- Lazy loading of images
- Optimized CSS and JavaScript
- Efficient database queries
- JWT token-based stateless authentication
- LocalStorage for client-side cart persistence

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- CORS enabled
- Environment variables for sensitive data
- Input validation

## 📝 Sample Data

The application includes sample product categories:
- Electronics
- Clothing
- Books
- Home
- Sports

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify MongoDB credentials if using MongoDB Atlas

### Port Already in Use
- Change PORT in .env file to an available port
- Or kill the process using the port

### CORS Issues
- Ensure CORS middleware is enabled
- Check API endpoint URLs in frontend/js/api.js

## 📞 Support

For issues or questions, please create an issue in the repository.

## 🎓 Learning Resources

- Express.js Documentation: https://expressjs.com
- MongoDB Documentation: https://docs.mongodb.com
- Bootstrap Documentation: https://getbootstrap.com/docs
- JWT Documentation: https://jwt.io

---

**Built with ❤️ for CodeAlpha Internship**

Happy Coding! 🚀
