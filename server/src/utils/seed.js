require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const seedData = async () => {
  await connectDB();

  await User.deleteMany({});
  await Category.deleteMany({});
  await Product.deleteMany({});

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@shopverse.com',
    password: 'admin123',
    role: 'admin',
  });

  const user = await User.create({
    name: 'John Doe',
    email: 'user@shopverse.com',
    password: 'user123',
    role: 'user',
  });

  console.log('Users seeded:', admin.email, user.email);

  const categories = await Category.insertMany([
    { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and tech', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400' },
    { name: 'Fashion', slug: 'fashion', description: 'Trendy clothing and accessories', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400' },
    { name: 'Footwear', slug: 'footwear', description: 'Premium shoes and sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { name: 'Home & Living', slug: 'home-living', description: 'Modern home essentials', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400' },
    { name: 'Sports', slug: 'sports', description: 'Athletic gear and equipment', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba7951?w=400' },
    { name: 'Beauty', slug: 'beauty', description: 'Skincare and cosmetics', image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=400' },
  ]);

  const products = [
    {
      name: 'AirPods Pro Max',
      slug: 'airpods-pro-max',
      description: 'Premium wireless earbuds with active noise cancellation, spatial audio, and all-day battery life.',
      price: 249.99,
      comparePrice: 299.99,
      category: categories[0]._id,
      brand: 'Apple',
      images: ['https://images.unsplash.com/photo-1606220945770-b5b6c2b55bf1?w=600', 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600'],
      stock: 50,
      rating: 4.8,
      numReviews: 124,
      isFeatured: true,
      isTrending: true,
      tags: ['wireless', 'audio', 'premium'],
    },
    {
      name: 'MacBook Pro 16"',
      slug: 'macbook-pro-16',
      description: 'Powerful laptop with M3 chip, stunning Retina display, and all-day battery for professionals.',
      price: 2499.99,
      comparePrice: 2699.99,
      category: categories[0]._id,
      brand: 'Apple',
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600', 'https://images.unsplash.com/photo-1611186871348-b1ce696e49c9?w=600'],
      stock: 25,
      rating: 4.9,
      numReviews: 89,
      isFeatured: true,
      isTrending: true,
      tags: ['laptop', 'apple', 'professional'],
    },
    {
      name: 'Air Jordan Retro',
      slug: 'air-jordan-retro',
      description: 'Iconic basketball sneakers with premium leather upper and Air cushioning for ultimate comfort.',
      price: 189.99,
      comparePrice: 220.00,
      category: categories[2]._id,
      brand: 'Nike',
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', 'https://images.unsplash.com/photo-1606107557195-0a29cbf1c12a?w=600'],
      stock: 100,
      rating: 4.7,
      numReviews: 256,
      isFeatured: true,
      isTrending: true,
      tags: ['sneakers', 'nike', 'basketball'],
    },
    {
      name: 'Nike Air Max 270',
      slug: 'nike-air-max-270',
      description: 'Revolutionary Air unit delivers unrivaled, all-day comfort in a sleek modern design.',
      price: 159.99,
      comparePrice: 180.00,
      category: categories[2]._id,
      brand: 'Nike',
      images: ['https://images.unsplash.com/photo-1600185365926-3a8ce9cdb7eb?w=600'],
      stock: 75,
      rating: 4.6,
      numReviews: 198,
      isTrending: true,
      tags: ['running', 'nike', 'comfort'],
    },
    {
      name: 'Premium Leather Jacket',
      slug: 'premium-leather-jacket',
      description: 'Handcrafted genuine leather jacket with modern fit and premium hardware details.',
      price: 349.99,
      comparePrice: 449.99,
      category: categories[1]._id,
      brand: 'Zara',
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600'],
      stock: 30,
      rating: 4.5,
      numReviews: 67,
      isFeatured: true,
      tags: ['fashion', 'leather', 'premium'],
    },
    {
      name: 'Smart Watch Ultra',
      slug: 'smart-watch-ultra',
      description: 'Advanced fitness tracking, GPS, heart rate monitoring, and 7-day battery life.',
      price: 399.99,
      comparePrice: 449.99,
      category: categories[0]._id,
      brand: 'Samsung',
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'],
      stock: 60,
      rating: 4.4,
      numReviews: 143,
      isTrending: true,
      tags: ['watch', 'fitness', 'smart'],
    },
    {
      name: 'Wireless Gaming Headset',
      slug: 'wireless-gaming-headset',
      description: 'Immersive 7.1 surround sound with noise-canceling mic for competitive gaming.',
      price: 129.99,
      comparePrice: 159.99,
      category: categories[0]._id,
      brand: 'Razer',
      images: ['https://images.unsplash.com/photo-1599669454699-248893623392?w=600'],
      stock: 45,
      rating: 4.3,
      numReviews: 89,
      tags: ['gaming', 'headset', 'wireless'],
    },
    {
      name: 'Designer Sunglasses',
      slug: 'designer-sunglasses',
      description: 'UV400 protection with polarized lenses in a timeless aviator frame design.',
      price: 89.99,
      comparePrice: 120.00,
      category: categories[1]._id,
      brand: 'Ray-Ban',
      images: ['https://images.unsplash.com/photo-1572635196233-8f9f758d0869?w=600'],
      stock: 80,
      rating: 4.6,
      numReviews: 112,
      tags: ['accessories', 'sunglasses', 'fashion'],
    },
    {
      name: 'Yoga Mat Premium',
      slug: 'yoga-mat-premium',
      description: 'Eco-friendly non-slip yoga mat with alignment lines and carrying strap.',
      price: 49.99,
      comparePrice: 69.99,
      category: categories[4]._id,
      brand: 'Lululemon',
      images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600'],
      stock: 120,
      rating: 4.7,
      numReviews: 234,
      tags: ['fitness', 'yoga', 'wellness'],
    },
    {
      name: 'Skincare Set Deluxe',
      slug: 'skincare-set-deluxe',
      description: 'Complete 5-piece skincare routine with vitamin C serum, moisturizer, and SPF.',
      price: 79.99,
      comparePrice: 99.99,
      category: categories[5]._id,
      brand: 'GlowLab',
      images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600'],
      stock: 90,
      rating: 4.8,
      numReviews: 178,
      isFeatured: true,
      tags: ['beauty', 'skincare', 'premium'],
    },
    {
      name: 'Minimal Desk Lamp',
      slug: 'minimal-desk-lamp',
      description: 'Adjustable LED desk lamp with touch controls and wireless phone charging base.',
      price: 69.99,
      comparePrice: 89.99,
      category: categories[3]._id,
      brand: 'IKEA',
      images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600'],
      stock: 55,
      rating: 4.4,
      numReviews: 56,
      tags: ['home', 'lighting', 'modern'],
    },
    {
      name: 'Running Shorts Pro',
      slug: 'running-shorts-pro',
      description: 'Lightweight moisture-wicking running shorts with built-in liner and zip pocket.',
      price: 44.99,
      comparePrice: 55.00,
      category: categories[4]._id,
      brand: 'Nike',
      images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600'],
      stock: 150,
      rating: 4.5,
      numReviews: 92,
      tags: ['running', 'sportswear', 'nike'],
    },
  ];

  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products and ${categories.length} categories`);
  process.exit();
};

seedData().catch((err) => {
  console.error(err);
  process.exit(1);
});
