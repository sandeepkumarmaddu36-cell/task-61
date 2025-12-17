import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Grand Plaza Hotel</h3>
            <p>Experience luxury and comfort in the heart of the city. Your perfect stay awaits.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#rooms">Rooms</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📍 123 Luxury Avenue, Downtown</p>
            <p>📞 (555) 123-4567</p>
            <p>✉️ info@grandplazahotel.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Grand Plaza Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
