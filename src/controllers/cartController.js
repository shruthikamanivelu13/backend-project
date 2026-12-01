const Cart = require('../models/Cart');

// POST /cart/add   body: { userId, productId }
exports.addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    // already cart la irundha quantity +1
    const item = await Cart.findOne({ userId, productId });
    if (item) {
      item.quantity += 1;
      await item.save();
      return res.json({ message: 'Quantity increased', item });
    }

    const newItem = await Cart.create({ userId, productId });
    res.json({ message: 'Added to cart', item: newItem });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /cart/:userId
exports.getCart = async (req, res) => {
  try {
    const items = await Cart.find({ userId: req.params.userId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
