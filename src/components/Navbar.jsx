import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="navbar">
      <div className="logo">AI Wellness</div>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
        <Link to="/features" onClick={() => setMenuOpen(false)}>Features</Link>
        <Link to="/podcasts" onClick={() => setMenuOpen(false)}>Podcasts</Link>
        <Link to="/reports" onClick={() => setMenuOpen(false)}>News & Reports</Link>

        {/* ✅ MOBILE AUTH BUTTONS */}
        <div className="auth-mobile">
          <Link to="/login" onClick={() => setMenuOpen(false)} className="login">
            Login
          </Link>
          <Link to="/register" onClick={() => setMenuOpen(false)} className="register">
            Register
          </Link>
        </div>
      </nav>

      {/* DESKTOP AUTH */}
      <div className="auth">
        <Link to="/login" className="login">Login</Link>
        <Link to="/register" className="register">Register</Link>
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
