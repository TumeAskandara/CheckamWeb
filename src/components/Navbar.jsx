import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa"; // Import hamburger icons
import Button from "../components/Button"; 
import "../styles/Navbar.css";

const Navbar = () => {
  const location = useLocation(); // Get current route
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/"> {/* Logo Redirects to Home */}
          {/* <img src="/logo.png" alt="Logo" /> */}
        </Link>
      </div>

      {/* Hamburger Menu Icon (Shows on Small Screens) */}
      <div className="hamburger_1" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Plumbers</Link></li>
        <li><Link to="/">Auto Services</Link></li>
        <li><Link to="/">Home Services</Link></li>
        {/* Show Login/Signup ONLY on Landing Page */}
        {location.pathname === "/" && (
          <div className="auth-buttons">
            <Link to="/login">
              <Button text="Login" variant="btn-secondary" />
            </Link>
            <Link to="/signup">
              <Button text="Sign Up" variant="btn-primary" />
            </Link>
          </div>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
