const express = require('express');
const Review = require('../models/Review');
const Movie = require('../models/Movie');
const { protect } = require('../middleware/authMiddleware');
const mongoose = require('mongoose');

const router = express.Router();

/**
 * GET reviews for a movie
 */
// GET review stats for a movie (avg rating + count)
router.get('/stats/:movieId', async (req, res) => {
  try {
    const movieId = req.params.movieId;

    const stats = await Review.aggregate([
      { $match: { movie: new mongoose.Types.ObjectId(movieId) } },
      {
        $group: {
          _id: "$movie",
          avgRating: { $avg: "$rating" },
          count: { $sum: 1 }
        }
      }
    ]);

    if (stats.length === 0) {
      return res.json({ avgRating: 0, count: 0 });
    }

    res.json({
      avgRating: Number(stats[0].avgRating.toFixed(1)),
      count: stats[0].count
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load review stats" });
  }
});

router.get('/:movieId', async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .populate('user', 'email');

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load reviews' });
  }
});

/**
 * POST a review (logged-in user)
 */
router.post('/:movieId', protect, async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating) {
    return res.status(400).json({ message: 'Rating is required' });
  }

  try {
    const movie = await Movie.findById(req.params.movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const existing = await Review.findOne({
      movie: movie._id,
      user: req.user._id
    });

    if (existing) {
      return res.status(400).json({ message: 'You already reviewed this movie' });
    }

    const review = await Review.create({
      movie: movie._id,
      user: req.user._id,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add review' });
  }
});

module.exports = router;
