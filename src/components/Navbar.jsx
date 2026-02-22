import { NavLink } from "react-router-dom";
import { useState } from "react";
import DarkModeToggle from "./DarkModeToggle";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <span className="moon">🌙</span>
        <span className="logo-text">Ramadan Daily Life</span>
      </div>

      {/* Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/quran" onClick={() => setMenuOpen(false)}>
          Quran
        </NavLink>
        <NavLink to="/prayer" onClick={() => setMenuOpen(false)}>
          Prayer
        </NavLink>
        <NavLink to="/zakat" onClick={() => setMenuOpen(false)}>
          Zakat
        </NavLink>
      </div>

      {/* Right Side */}
      <div className="nav-right">
        <DarkModeToggle />
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </nav>
  );
}

export default Navbar;