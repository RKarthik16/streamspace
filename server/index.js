// server/index.js

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Movie = require("./models/Movie");

require("dotenv").config();

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/userRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

// Create app FIRST
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("StreamScape API is running...");
});

// Movies route — MUST return plain array
app.get("/api/movies", async (req, res) => {
  try {
    const movies = await Movie.find({});
    res.json(movies); // ✅ array only
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRoutes);

// Start server
const PORT = process.env.PORT || 5000;
connectDB();

app.listen(PORT, () => {
  console.log(`StreamScape server running on port ${PORT}`);
});
