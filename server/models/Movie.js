// models/Movie.js
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    genres: {
      type: [String],
      default: [],
    },
    ottPlatforms: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      default: '',
    },
    posterUrl: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;
