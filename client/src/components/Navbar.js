import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="nav-bar">
      <Link to="/" className="logo">StreamScape</Link>

      <div className="menu">
        <Link to="/">Movies</Link>
        <Link to="/watchlist">Watchlist</Link>

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span className="user-email">{user.email}</span>
            <button onClick={() => { logout(); navigate("/"); }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
