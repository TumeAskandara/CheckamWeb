import React, { useState } from "react";
import "../styles/AdminNavbar.css";
import { FaBars, FaTimes } from "react-icons/fa"; 

const AdminNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="admin">
      <div className="hamburgerr" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
      <ul className={menuOpen ? "open" : ""}>
        <li>User Management</li>
        <li>Business Management</li>
        <li>Reports</li>
        <li>Settings</li>
        <li>Log Out</li>
        <li><input type="text" placeholder="Search in site" /></li>
      </ul>
    </nav>
  );
};

export default AdminNavbar;
