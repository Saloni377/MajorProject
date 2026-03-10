import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="navbar">
      <div className="logo">AI Wellness</div>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
        <NavLink to="/features" onClick={() => setMenuOpen(false)}>Features</NavLink>
        <NavLink to="/podcasts" onClick={() => setMenuOpen(false)}>Podcasts</NavLink>
        <NavLink to="/reports" onClick={() => setMenuOpen(false)}>Reports</NavLink>

        {/* ✅ MOBILE AUTH BUTTONS */}
        <div className="auth-mobile">
          <Link to="/login" onClick={() => setMenuOpen(false)} className="login">
            Sign In
          </Link>
          <Link to="/register" onClick={() => setMenuOpen(false)} className="register">
            Create Account
          </Link>
        </div>
      </nav>

      {/* DESKTOP AUTH */}
      <div className="auth">
        <Link to="/login" className="login">Sign In</Link>
        <Link to="/register" className="register">Create Account</Link>
      </div>

      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}
