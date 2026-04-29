// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-logo">
            <span className="logo-icon">✈️</span>
            TravelWise
          </h3>
          <p className="footer-description">
            Discover amazing destinations and create unforgettable memories with TravelWise.
            Your journey begins here.
          </p>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📸</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">▶️</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Popular Destinations</h4>
          <ul>
            <li><a href="#">Jagannath Temple, Odisha</a></li>
            <li><a href="#">Taj Mahal, Delhi</a></li>
            <li><a href="#">Kedarnath, Uttarkhand</a></li>
            <li><a href="#">Ladakh, Kashmir</a></li>
            <li><a href="#">Rameswaram, Tamil Nadu</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul className="contact-info">
            <li>📍 123 Travel Street, Wanderlust City</li>
            <li>📞 +91 89100 23467 </li>
            <li>✉️ info@travelwise.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 TravelWise. All rights reserved. | Designed with ❤️ for travelers</p>
      </div>
    </footer>
  );
};

export default Footer;