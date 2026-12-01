const User = require('../models/User');

// POST /register
exports.register = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({ message: 'Registered', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: 'Wrong email or password' });
    }
    res.json({ message: 'Login success', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
