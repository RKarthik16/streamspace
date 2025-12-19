import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function MovieDetail() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);

  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [stats, setStats] = useState({ avgRating: 0, count: 0 });
  const [alreadyReviewed, setAlreadyReviewed] = useState(false);

  const [rating, setRating] = useState(8);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ----------------------------------------------------------
  // Load movie, reviews, stats
  // ----------------------------------------------------------
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const movieRes = await fetch("http://localhost:5000/api/movies");
        const movies = await movieRes.json();
        const foundMovie = movies.find((m) => m._id === id);

        if (!foundMovie) {
          setError("Movie not found");
          return;
        }

        const reviewRes = await fetch(`http://localhost:5000/api/reviews/${id}`);
        const reviewData = await reviewRes.json();

        const statsRes = await fetch(`http://localhost:5000/api/reviews/stats/${id}`);
        const statsData = await statsRes.json();

        if (mounted) {
          setMovie(foundMovie);
          setReviews(reviewData);
          setStats(statsData);

          if (token) {
            const userRes = await fetch("http://localhost:5000/api/users/me", {
              headers: { Authorization: `Bearer ${token}` }
            });
            const userData = await userRes.json();
            const userId = userData?._id;

            const hasReviewed = reviewData.some(
              (r) => r.user && r.user._id === userId
            );
            setAlreadyReviewed(hasReviewed);
          }
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load movie details");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadData();
    return () => { mounted = false; };
  }, [id, token]);

  // ----------------------------------------------------------
  // Submit review
  // ----------------------------------------------------------
  const submitReview = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5000/api/reviews/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to submit review");
        return;
      }

      setReviews((prev) => [...prev, data]);
      setAlreadyReviewed(true);
      setComment("");

      const statsRes = await fetch(`http://localhost:5000/api/reviews/stats/${id}`);
      const statsData = await statsRes.json();
      setStats(statsData);

    } catch (err) {
      console.error(err);
      alert("Network error while submitting review");
    }
  };

  // ----------------------------------------------------------
  // UI states
  // ----------------------------------------------------------
  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: "center", paddingTop: 80 }}>
        <div className="spinner" />
      </div>
    );
  }

  if (error) {
    return <h2 style={{ textAlign: "center" }}>{error}</h2>;
  }

  // ----------------------------------------------------------
  // Render
  // ----------------------------------------------------------
  return (
    <div className="app-container">

      {/* Movie Header */}
      <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
        {movie.posterUrl && (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            style={{
              width: 300,
              borderRadius: 16,
              boxShadow: "0 16px 40px rgba(0,0,0,0.6)"
            }}
          />
        )}

        <div style={{ maxWidth: 600 }}>
          <h1>{movie.title}</h1>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Genres:</strong> {movie.genres.join(", ")}</p>
          <p><strong>IMDb Rating:</strong> ⭐ {movie.rating}</p>

          <p style={{ marginTop: 12 }}>{movie.description}</p>

          <p style={{ marginTop: 12 }}>
            <strong>User Rating:</strong>{" "}
            {stats.count > 0
              ? `⭐ ${stats.avgRating} (${stats.count} reviews)`
              : "No reviews yet"}
          </p>
        </div>
      </div>

      <hr style={{ margin: "32px 0" }} />

      {/* Reviews */}
      <h2>User Reviews</h2>

      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r) => (
        <div
          key={r._id}
          style={{
            background: "#111827",
            padding: 16,
            borderRadius: 12,
            marginBottom: 16
          }}
        >
          <strong>{r.user?.email || "User"}</strong>
          <p style={{ margin: "6px 0" }}>⭐ {r.rating}</p>
          {r.comment && <p>{r.comment}</p>}
        </div>
      ))}

      {/* Review Form */}
      {token && (
        <>
          <hr style={{ margin: "32px 0" }} />
          <h3>Add Your Review</h3>

          {alreadyReviewed ? (
            <p style={{ color: "#10b981", fontWeight: 600 }}>
              You have already reviewed this movie.
            </p>
          ) : (
            <form onSubmit={submitReview} className="auth-form">
              <label>Rating (1–10)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                required
              />

              <label>Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button className="primary">Submit Review</button>
            </form>
          )}
        </>
      )}
    </div>
  );
}
