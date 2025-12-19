import React, { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/AuthContext';

export default function Watchlist() {
  const { token } = useContext(AuthContext);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (!token) return;

    const load = async () => {
      const res = await fetch('http://localhost:5000/api/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setMovies(data.watchlist);
    };
    load();
  }, [token]);

  if (!token) return <h2 style={{ textAlign: 'center' }}>Login to view watchlist</h2>;

  return (
    <div className="app-container">
      <h2>Your Watchlist</h2>

      <div className="movies-grid">
        {movies.map((m) => (
          <div key={m._id} className="movie-card">
            <h3>{m.title}</h3>
            <p>⭐ {m.rating}</p>
            <p>{m.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
