import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import "./Navbar.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Dispatch logout action
    dispatch({ type: 'LOGOUT' });
    // Redirect to login page
    navigate('/');
  };

  const handleBusinessList = () => {
    // Navigate to business list page
    navigate('/business-list');
  };

  return (
    <nav className="business-navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Manage Your Business Portal Here</div>
        <div className="navbar-menu">
          <button 
            className="navbar-button" 
            onClick={handleBusinessList}
          >
            My Businesses
          </button>
          <button 
            className="navbar-button logout-button" 
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;