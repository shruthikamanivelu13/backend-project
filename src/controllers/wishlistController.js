const Wishlist = require('../models/Wishlist');

// POST /wishlist/add   body: { userId, productId }
exports.addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    // already wishlist la irundha thirumba add panna vendaam
    const exists = await Wishlist.findOne({ userId, productId });
    if (exists) {
      return res.json({ message: 'Already in wishlist' });
    }

    const item = await Wishlist.create({ userId, productId });
    res.json({ message: 'Added to wishlist', item });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /wishlist/:userId
exports.getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({ userId: req.params.userId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
