import React, { useState } from "react";
import { FaBars, FaTimes, FaTachometerAlt, FaUsers, FaBox, FaChartBar, FaShoppingCart } from "react-icons/fa";
import "../styles/Sidebar.css";

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <div className="hamburger" onClick={toggleSidebar}>
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </div>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>Admin Dashboard</h2>
        <ul>
          <li><FaTachometerAlt /> Dashboard</li>
          <li><FaUsers /> Users</li>
          <li><FaBox /> Products</li>
          <li><FaShoppingCart /> Sales</li>
          <li><FaChartBar /> Analytics</li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
