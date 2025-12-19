const mongoose = require("mongoose");
require("dotenv").config();

const Movie = require("../models/Movie");

const movies = [
  {
    title: "Inception",
    year: 2010,
    genres: ["Sci-Fi", "Thriller"],
    ottPlatforms: ["Netflix", "Prime Video"],
    rating: 8.8,
    description: "A thief who steals corporate secrets through dream-sharing technology.",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Crime"],
    ottPlatforms: ["Prime Video"],
    rating: 9.0,
    description: "Batman faces the Joker.",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Drama"],
    ottPlatforms: ["Netflix"],
    rating: 8.6,
    description: "Explorers travel through a wormhole.",
    posterUrl: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
  },
  {
    title: "RRR",
    year: 2022,
    genres: ["Action", "Drama"],
    ottPlatforms: ["Netflix"],
    rating: 8.0,
    description: "Two revolutionaries fight against the British Raj.",
    posterUrl: "https://image.tmdb.org/t/p/w500/ljHw5eIMnki3HekwkKwCCHsRSbH.jpg"
  },
  {
    title: "The Bear",
    year: 2022,
    genres: ["Drama"],
    ottPlatforms: ["Disney+"],
    rating: 8.7,
    description: "A chef runs his family restaurant.",
    posterUrl: "https://media.themoviedb.org/t/p/w600_and_h900_face/eKfVzzEazSIjJMrw9ADa2x8ksLz.jpg"
  }
];

async function seedMovies() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected for seeding");

    // 🔥 CLEAR OLD MOVIES (IMPORTANT)
    await Movie.deleteMany({});
    console.log("🗑️ Old movies removed");

    const inserted = await Movie.insertMany(movies);
    console.log(`🎬 ${inserted.length} movies inserted`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seedMovies();
