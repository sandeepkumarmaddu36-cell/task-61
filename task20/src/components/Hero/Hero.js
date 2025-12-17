import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h2>Luxury & Comfort</h2>
        <h1>Experience the Perfect Stay</h1>
        <p>Elegant rooms, world-class amenities, and exceptional service in the heart of the city</p>
        <div className="hero-buttons">
          <button className="btn-primary">Book Your Stay</button>
          <button className="btn-secondary">Explore Rooms</button>
        </div>
      </div>
      <div className="hero-features">
        <div className="feature">
          <span className="icon">⭐</span>
          <h3>5-Star Rating</h3>
        </div>
        <div className="feature">
          <span className="icon">🏊</span>
          <h3>Infinity Pool</h3>
        </div>
        <div className="feature">
          <span className="icon">🍽️</span>
          <h3>Fine Dining</h3>
        </div>
        <div className="feature">
          <span className="icon">🚗</span>
          <h3>Free Parking</h3>
        </div>
      </div>
    </section>
  );
};

export default Hero;