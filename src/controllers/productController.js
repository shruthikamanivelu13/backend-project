const Product = require('../models/Product');

// POST /product/create
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({ message: 'Product created', product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /product/all
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
