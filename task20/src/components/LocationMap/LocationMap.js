import React from 'react';
import './LocationMap.css';

const LocationMap = () => {
  const hotelLocation = {
    lat: 40.7128,
    lng: -74.0060,
    address: "123 Luxury Street, New York, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "info@grandplazahotel.com"
  };

  return (
    <section className="location-map" id="location">
      <div className="container">
        <h2 className="section-title">Our Location</h2>
        <div className="location-content">
          <div className="map-container">
            {/* For a real implementation, you would use Google Maps API or similar */}
            <div className="map-placeholder">
              <div className="map-marker">
                📍
              </div>
              <p>Interactive Map Here</p>
              <p className="map-note">(Google Maps integration available)</p>
            </div>
          </div>
          
          <div className="location-info">
            <h3>Grand Plaza Hotel</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Address:</strong>
                  <p>{hotelLocation.address}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone:</strong>
                  <p>{hotelLocation.phone}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <strong>Email:</strong>
                  <p>{hotelLocation.email}</p>
                </div>
              </div>
            </div>
            
            <div className="transportation">
              <h4>Transportation</h4>
              <ul>
                <li>🚇 Subway: 5 min walk to station</li>
                <li>✈️ Airport: 30 min drive</li>
                <li>🚕 Taxi stand available 24/7</li>
                <li>🅿️ Valet parking included</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;