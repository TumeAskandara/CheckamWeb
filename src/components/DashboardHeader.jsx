import React, { useState } from "react";
import "../styles/Dashboard.css";
import { FaBars, FaTimes } from "react-icons/fa"; // Import hamburger icons

const DashboardHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="dashboard-header">
      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
      <nav>
        <ul className={menuOpen ? "open" : ""}>
          <li>Home</li>
          <li>Images</li>
          <li>Operation Hours</li>
          <li>Services</li>
          <li>Contacts</li>
          <li>Reviews</li>
          <li>Favorites</li>
          <li>Verification</li>
        </ul>
      </nav>
    </header>
  );
};

export default DashboardHeader;
