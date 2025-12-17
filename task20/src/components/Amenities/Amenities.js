import React from 'react';
import './Amenities.css';

const amenities = [
  { icon: '🏊', title: 'Infinity Pool', description: 'Stunning rooftop pool with city views' },
  { icon: '🍽️', title: 'Restaurant', description: 'Fine dining with international cuisine' },
  { icon: '💆', title: 'Spa & Wellness', description: 'Full-service spa and fitness center' },
  { icon: '🚗', title: 'Valet Parking', description: 'Complimentary valet parking service' },
  { icon: '🛎️', title: '24/7 Concierge', description: 'Round-the-clock concierge service' },
  { icon: '📶', title: 'High-speed WiFi', description: 'Complimentary high-speed internet' },
];

const Amenities = () => {
  return (
    <section className="amenities" id="amenities">
      <div className="container">
        <h2 className="section-title">Hotel Amenities</h2>
        <p className="section-subtitle">Everything you need for a perfect stay</p>
        
        <div className="amenities-grid">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-card">
              <div className="amenity-icon">{amenity.icon}</div>
              <h3>{amenity.title}</h3>
              <p>{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;