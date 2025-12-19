const express = require('express');
const User = require('../models/User');
const Movie = require('../models/Movie');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('watchlist');
    res.json({
      email: user.email,
      name: user.name,
      watchlist: user.watchlist
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/watchlist/:movieId', protect, async (req, res) => {
  try {
    const movieId = req.params.movieId;
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const user = await User.findById(req.user._id);
    if (!user.watchlist.some(id => id.toString() === movie._id.toString())) {
      user.watchlist.push(movie._id);
      await user.save();
    }

    const populated = await User.findById(user._id).populate('watchlist');
    res.json(populated.watchlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/watchlist/:movieId', protect, async (req, res) => {
  try {
    const movieId = req.params.movieId;
    const user = await User.findById(req.user._id);
    user.watchlist = user.watchlist.filter((id) => id.toString() !== movieId.toString());
    await user.save();
    const populated = await User.findById(user._id).populate('watchlist');
    res.json(populated.watchlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
