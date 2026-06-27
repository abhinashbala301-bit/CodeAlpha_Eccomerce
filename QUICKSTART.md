# 🚀 Quick Start Guide

Get your CodeAlpha Store running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd ecommerce-store
npm install
```

## Step 2: Setup MongoDB

### Option A: Local MongoDB
```bash
# Download and install MongoDB from https://www.mongodb.com/try/download/community

# Start MongoDB service:
# Windows: Run "mongod" in Command Prompt
# Mac/Linux: brew services start mongodb-community
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update MONGODB_URI in .env file

## Step 3: Configure Environment

The `.env` file is already created with default values:

```
MONGODB_URI=mongodb://localhost:27017/ecommerce-store
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

> ⚠️ **Important**: For production, change `JWT_SECRET` to a strong random string!

## Step 4: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Expected output:
```
Server is running on http://localhost:5000
MongoDB connected successfully
```

## Step 5: Access the Application

Open your browser and navigate to:
- **Home**: http://localhost:5000
- **Products**: http://localhost:5000/products
- **Cart**: http://localhost:5000/cart

## 📱 Quick Test

### 1. Register a User
1. Go to http://localhost:5000/register
2. Fill in the form with:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
3. Click "Create Account"

### 2. Login
1. Go to http://localhost:5000/login
2. Use your registered email and password
3. You should be logged in

### 3. Add Products to Cart
1. Go to http://localhost:5000/products
2. Browse products
3. Click "Add to Cart"
4. Go to http://localhost:5000/cart to view your cart

### 4. Complete Checkout
1. From cart page, click "Proceed to Checkout"
2. Fill in shipping address
3. Select payment method
4. Click "Place Order"
5. View order history at http://localhost:5000/orders

## 🔧 Troubleshooting

### "MongoDB connection error"
- [ ] Verify MongoDB is running
- [ ] Check MONGODB_URI in .env
- [ ] Check MongoDB credentials (if using Atlas)

### "Port 5000 already in use"
```bash
# Change PORT in .env file to another port (e.g., 3000)
PORT=3000
```

### "Cannot GET /"
- [ ] Make sure server is running
- [ ] Check http://localhost:5000 in browser
- [ ] Check browser console for errors (F12)

### "Products not showing"
- [ ] Add sample products to database
- [ ] Check MongoDB connection

## 📊 Adding Sample Products

Create a file `seed-data.js` in root directory:

```javascript
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./backend/models/Product');
const connectDB = require('./backend/config/db');

connectDB();

const products = [
  {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 99.99,
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    reviews: 120
  },
  {
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand for better ergonomics',
    price: 39.99,
    category: 'Home',
    stock: 100,
    rating: 4.8,
    reviews: 89
  },
  {
    name: 'Programming Book',
    description: 'Learn JavaScript from scratch',
    price: 29.99,
    category: 'Books',
    stock: 200,
    rating: 4.7,
    reviews: 250
  }
];

async function seedData() {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Sample data added successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
```

Run it with:
```bash
node seed-data.js
```

## 🎯 Next Steps

1. **Customize**: Update colors and branding in `frontend/css/style.css`
2. **Add Products**: Add more products via admin panel or direct DB update
3. **Deploy**: Deploy to Heroku, Vercel, or your preferred hosting
4. **Scale**: Add payment gateway integration, email notifications, etc.

## 📚 Useful Commands

```bash
# Check if MongoDB is running
# Windows: tasklist | find "mongod"
# Mac: ps aux | grep mongod

# Stop MongoDB
# Windows: taskkill /IM mongod.exe
# Mac: brew services stop mongodb-community

# View MongoDB data
# Use MongoDB Compass GUI or command line: mongo

# Clear npm cache if having issues
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **Bootstrap 5**: https://getbootstrap.com/docs/5.0/
- **JWT Auth**: https://jwt.io/introduction
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/

## ✅ Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] Server running (`npm run dev`)
- [ ] Able to access http://localhost:5000
- [ ] Can register and login
- [ ] Can add products to cart
- [ ] Can complete checkout

## 🎉 You're All Set!

Your e-commerce store is now running! Start exploring and customizing it.

**Happy Coding!** 🚀

---

**Issues?** Check the full README.md for more detailed information and troubleshooting.
