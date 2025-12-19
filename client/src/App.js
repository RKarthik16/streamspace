import React, { useEffect, useState, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AuthContext, { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Watchlist from "./pages/Watchlist";
import MovieDetail from "./pages/MovieDetail";
import "./App.css";

/* =======================
   HOME COMPONENT
======================= */
function Home() {
  const { token } = useContext(AuthContext);

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [userWatchlist, setUserWatchlist] = useState([]);

  /* Load movies */
  useEffect(() => {
  const loadMovies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/movies");
      const data = await res.json();

      // 🔴 FORCE NORMALIZATION
      const moviesArray = Array.isArray(data)
        ? data
        : Array.isArray(data.value)
        ? data.value
        : [];

      // 🔴 LOG ONCE TO CONFIRM
      console.log("NORMALIZED MOVIES:", moviesArray);

      setMovies(moviesArray);
    } catch (err) {
      console.error("Failed to load movies", err);
      setMovies([]);
    }
  };

  loadMovies();
}, []);


  /* Load user watchlist */
  useEffect(() => {
    if (!token) return;

    fetch("http://localhost:5000/api/users/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.watchlist) {
          setUserWatchlist(data.watchlist.map((m) => m._id));
        }
      })
      .catch(() => {});
  }, [token]);

  /* Toggle watchlist */
  const toggleWatchlist = async (movieId) => {
    if (!token) {
      alert("Please login first");
      return;
    }

    const exists = userWatchlist.includes(movieId);
    const method = exists ? "DELETE" : "POST";

    const res = await fetch(
      `http://localhost:5000/api/users/watchlist/${movieId}`,
      {
        method,
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    if (res.ok) {
      setUserWatchlist((prev) =>
        exists ? prev.filter((id) => id !== movieId) : [...prev, movieId]
      );
    }
  };

  /* Platform filter */
  const platforms = [
    "all",
    ...new Set(movies.flatMap((m) => m.ottPlatforms || []))
  ];

  /* Apply filters */
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.genres.join(" ").toLowerCase().includes(search.toLowerCase());

    const matchesPlatform =
      platformFilter === "all" ||
      movie.ottPlatforms.includes(platformFilter);

    return matchesSearch && matchesPlatform;
  });

  return (
    <div className="app-container">
      <h1>StreamScape</h1>

      <input
        className="search"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={platformFilter}
        onChange={(e) => setPlatformFilter(e.target.value)}
      >
        {platforms.map((p) => (
          <option key={p} value={p}>
            {p === "all" ? "All Platforms" : p}
          </option>
        ))}
      </select>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <div key={movie._id} className="movie-card">
            <div className="poster-wrapper">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/no-poster.png";
                }}
              />
            </div>

            <div className="movie-info">
              <Link to={`/movie/${movie._id}`}>
                <h2>{movie.title}</h2>
              </Link>

              <p>⭐ {movie.rating}</p>

              <button onClick={() => toggleWatchlist(movie._id)}>
                {userWatchlist.includes(movie._id)
                  ? "Remove from Watchlist"
                  : "+ Add to Watchlist"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =======================
   APP ROOT
======================= */
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <nav className="navbar">
          <Link to="/">StreamScape</Link>
          <div>
            <Link to="/">Movies</Link>
            <Link to="/watchlist">Watchlist</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
