require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./backend/config/db');

connectDB();

const Product = require('./backend/models/Product');

const sampleProducts = [
  {
    name: 'Wireless Headphones Pro',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300?text=Wireless+Headphones',
    stock: 50,
    rating: 4.8,
    reviews: 250
  },
  {
    name: 'USB-C Fast Charger',
    description: 'High-speed USB-C charger with multiple ports for charging multiple devices simultaneously.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300?text=USB+Charger',
    stock: 100,
    rating: 4.6,
    reviews: 180
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with customizable switches and aluminum frame.',
    price: 149.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300?text=Mechanical+Keyboard',
    stock: 30,
    rating: 4.7,
    reviews: 320
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
    price: 29.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300?text=Wireless+Mouse',
    stock: 150,
    rating: 4.5,
    reviews: 420
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Premium quality 100% cotton t-shirt, comfortable and durable for everyday wear.',
    price: 24.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/300?text=Cotton+T-Shirt',
    stock: 200,
    rating: 4.4,
    reviews: 150
  },
  {
    name: 'Denim Jeans',
    description: 'Classic denim jeans with perfect fit and premium quality fabric.',
    price: 79.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/300?text=Denim+Jeans',
    stock: 80,
    rating: 4.6,
    reviews: 280
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned sole and breathable mesh material.',
    price: 129.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/300?text=Running+Shoes',
    stock: 60,
    rating: 4.7,
    reviews: 190
  },
  {
    name: 'Programming in JavaScript',
    description: 'Complete guide to JavaScript programming from basics to advanced concepts.',
    price: 45.99,
    category: 'Books',
    image: 'https://via.placeholder.com/300?text=JavaScript+Book',
    stock: 120,
    rating: 4.8,
    reviews: 450
  },
  {
    name: 'Web Development Essentials',
    description: 'Learn HTML, CSS, and JavaScript with practical projects and examples.',
    price: 39.99,
    category: 'Books',
    image: 'https://via.placeholder.com/300?text=Web+Dev+Book',
    stock: 90,
    rating: 4.7,
    reviews: 320
  },
  {
    name: 'Node.js Complete Guide',
    description: 'Master Node.js, Express, MongoDB and build scalable applications.',
    price: 49.99,
    category: 'Books',
    image: 'https://via.placeholder.com/300?text=Node+Book',
    stock: 75,
    rating: 4.9,
    reviews: 380
  },
  {
    name: 'Desk Lamp with USB',
    description: 'LED desk lamp with adjustable brightness and built-in USB charging port.',
    price: 34.99,
    category: 'Home',
    image: 'https://via.placeholder.com/300?text=Desk+Lamp',
    stock: 110,
    rating: 4.5,
    reviews: 200
  },
  {
    name: 'Laptop Stand Aluminum',
    description: 'Premium aluminum laptop stand for better ergonomics and monitor positioning.',
    price: 59.99,
    category: 'Home',
    image: 'https://via.placeholder.com/300?text=Laptop+Stand',
    stock: 85,
    rating: 4.8,
    reviews: 310
  },
  {
    name: 'Office Chair',
    description: 'Ergonomic office chair with adjustable height and lumbar support.',
    price: 249.99,
    category: 'Home',
    image: 'https://via.placeholder.com/300?text=Office+Chair',
    stock: 40,
    rating: 4.6,
    reviews: 150
  },
  {
    name: 'Sport Water Bottle',
    description: 'Durable stainless steel water bottle, keeps drinks cold for 24 hours.',
    price: 24.99,
    category: 'Sports',
    image: 'https://via.placeholder.com/300?text=Water+Bottle',
    stock: 200,
    rating: 4.5,
    reviews: 280
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with cushioning for comfortable workouts.',
    price: 34.99,
    category: 'Sports',
    image: 'https://via.placeholder.com/300?text=Yoga+Mat',
    stock: 130,
    rating: 4.7,
    reviews: 220
  },
  {
    name: 'Dumbbells Set',
    description: 'Adjustable dumbbells set from 5 to 25 lbs for home workouts.',
    price: 99.99,
    category: 'Sports',
    image: 'https://via.placeholder.com/300?text=Dumbbells',
    stock: 50,
    rating: 4.8,
    reviews: 340
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Product.deleteMany({});
    console.log('Cleared existing products...');

    // Insert sample data
    const result = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${result.length} products!`);

    // Close connection
    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeding
console.log('🌱 Starting database seeding...');
seedDatabase();
