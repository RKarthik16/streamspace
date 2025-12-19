import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, onWatchlist, inWatchlist }) {
  return (
    <div className="movie-card">

      {/* Poster */}
      <div className="movie-poster">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="rating">⭐ {movie.rating}</p>

        <Link to={`/movies/${movie._id}`} className="details-link">
          View Details
        </Link>

        <button
          className="watchlist-btn"
          onClick={() => onWatchlist(movie._id)}
        >
          {inWatchlist ? "Remove from Watchlist" : "+ Add to Watchlist"}
        </button>
      </div>

    </div>
  );
}
