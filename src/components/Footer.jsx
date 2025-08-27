import React from "react";
import "../styles/Footer.css"; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <div className="footer-column">
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="footer-column">
          <a href="#">Events</a>
          <a href="#">Blog</a>
          <a href="#">Career Opportunities</a>
          <a href="#">Support</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 Checkam</p>
        <div className="footer-bottom-links">
          <a href="#">Terms of Use</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
