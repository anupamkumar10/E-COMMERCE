const Product = require('../models/Product');
const Review = require('../models/Review');

const getProducts = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const query = {};
  if (req.query.category) query.category = req.query.category;
  if (req.query.brand) query.brand = req.query.brand;
  if (req.query.featured === 'true') query.isFeatured = true;
  if (req.query.trending === 'true') query.isTrending = true;
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }
  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  const sort = {};
  if (req.query.sort === 'price-asc') sort.price = 1;
  else if (req.query.sort === 'price-desc') sort.price = -1;
  else if (req.query.sort === 'rating') sort.rating = -1;
  else sort.createdAt = -1;

  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .populate('category', 'name slug')
    .sort(sort)
    .skip(skip)
    .limit(limit);

  res.json({ products, page, pages: Math.ceil(total / limit), total });
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name slug');
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const createProduct = async (req, res) => {
  const product = new Product(req.body);
  const created = await product.save();
  res.status(201).json(created);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    Object.assign(product, req.body);
    const updated = await product.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const getRelatedProducts = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
  })
    .limit(4)
    .populate('category', 'name slug');
  res.json(related);
};

const createReview = async (req, res) => {
  const { rating, title, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const alreadyReviewed = await Review.findOne({
    product: req.params.id,
    user: req.user._id,
  });
  if (alreadyReviewed) {
    return res.status(400).json({ message: 'Product already reviewed' });
  }

  const review = await Review.create({
    user: req.user._id,
    product: req.params.id,
    rating,
    title,
    comment,
  });

  const reviews = await Review.find({ product: req.params.id });
  product.numReviews = reviews.length;
  product.rating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  await product.save();

  res.status(201).json(review);
};

const getProductReviews = async (req, res) => {
  const reviews = await Review.find({ product: req.params.id })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 });
  res.json(reviews);
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRelatedProducts,
  createReview,
  getProductReviews,
};
