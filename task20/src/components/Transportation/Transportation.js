import React, { useState } from 'react';
import './Transportation.css';

const Transportation = () => {
  const [activeMode, setActiveMode] = useState('airport');

  const transportationModes = [
    {
      mode: 'airport',
      title: 'Airport Transfers',
      icon: '✈️',
      options: [
        {
          type: 'Private Car',
          price: '$75',
          duration: '30-45 mins',
          capacity: '3 passengers + luggage',
          features: ['Meet & greet', 'WiFi onboard', 'Bottled water']
        },
        {
          type: 'Shared Shuttle',
          price: '$35 per person',
          duration: '45-60 mins',
          capacity: 'Shared ride',
          features: ['Hotel drop-off', 'Fixed schedule', 'Affordable']
        },
        {
          type: 'Luxury Limousine',
          price: '$150',
          duration: '30 mins',
          capacity: '6 passengers',
          features: ['Champagne service', 'TV entertainment', 'Professional chauffeur']
        }
      ]
    },
    {
      mode: 'local',
      title: 'Local Transportation',
      icon: '🚕',
      options: [
        {
          type: 'Hotel Taxi Service',
          price: 'Metered',
          duration: 'On demand',
          capacity: '4 passengers',
          features: ['24/7 available', 'Hotel billed', 'Reliable drivers']
        },
        {
          type: 'Car Rental',
          price: 'From $50/day',
          duration: 'Flexible',
          capacity: 'Various sizes',
          features: ['Hotel delivery', 'Insurance included', 'GPS navigation']
        },
        {
          type: 'Bicycle Rental',
          price: '$15/day',
          duration: 'Day rental',
          capacity: '1 person',
          features: ['Helmet included', 'City map', 'Bike locks']
        }
      ]
    },
    {
      mode: 'tours',
      title: 'Sightseeing Tours',
      icon: '🚌',
      options: [
        {
          type: 'City Tour Bus',
          price: '$45',
          duration: '3 hours',
          capacity: '50 passengers',
          features: ['Live guide', 'Multiple stops', 'Audio commentary']
        },
        {
          type: 'Private Guided Tour',
          price: '$200',
          duration: '4 hours',
          capacity: 'Up to 6 people',
          features: ['Custom itinerary', 'Expert guide', 'Hotel pickup']
        },
        {
          type: 'Wine Country Tour',
          price: '$125',
          duration: '6 hours',
          capacity: '12 passengers',
          features: ['3 wineries visit', 'Lunch included', 'Wine tasting']
        }
      ]
    },
    {
      mode: 'public',
      title: 'Public Transit',
      icon: '🚇',
      options: [
        {
          type: 'Subway Pass',
          price: '$12/day',
          duration: '24 hours',
          capacity: 'Unlimited rides',
          features: ['All lines included', 'Easy to use', 'Tourist friendly']
        },
        {
          type: 'Bus Tickets',
          price: '$2.75/ride',
          duration: 'Single ride',
          capacity: 'Standard',
          features: ['Exact change needed', 'Frequent service', 'City coverage']
        },
        {
          type: 'Water Taxi',
          price: '$8 one-way',
          duration: '20 mins',
          capacity: '30 passengers',
          features: ['Scenic route', 'River views', 'Multiple stops']
        }
      ]
    }
  ];

  const currentMode = transportationModes.find(m => m.mode === activeMode);

  return (
    <section className="transportation" id="transportation">
      <div className="container">
        <div className="transportation-header">
          <h2 className="section-title">Transportation Services</h2>
          <p className="section-subtitle">Easy travel to and around our hotel</p>
        </div>

        <div className="transportation-tabs">
          {transportationModes.map((mode) => (
            <button
              key={mode.mode}
              className={`transport-tab ${activeMode === mode.mode ? 'active' : ''}`}
              onClick={() => setActiveMode(mode.mode)}
            >
              <span className="tab-icon">{mode.icon}</span>
              <span className="tab-text">{mode.title}</span>
            </button>
          ))}
        </div>

        <div className="transportation-content">
          <div className="mode-header">
            <h3>{currentMode.title}</h3>
            <div className="mode-icon">{currentMode.icon}</div>
          </div>

          <div className="options-grid">
            {currentMode.options.map((option, index) => (
              <div key={index} className="option-card">
                <div className="option-header">
                  <h4>{option.type}</h4>
                  <div className="option-price">{option.price}</div>
                </div>
                <div className="option-details">
                  <div className="detail-item">
                    <span className="detail-label">⏱️ Duration</span>
                    <span className="detail-value">{option.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">👥 Capacity</span>
                    <span className="detail-value">{option.capacity}</span>
                  </div>
                </div>
                <div className="option-features">
                  <h5>Features:</h5>
                  <ul>
                    {option.features.map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="option-actions">
                  <button className="btn-primary">Book Now</button>
                  <button className="btn-outline">More Info</button>
                </div>
              </div>
            ))}
          </div>

          {activeMode === 'airport' && (
            <div className="airport-info">
              <div className="info-card">
                <h4>✈️ Airport Information</h4>
                <div className="airports-grid">
                  <div className="airport">
                    <h5>International Airport (JFK)</h5>
                    <p>Distance: 25 miles • 45-60 minutes</p>
                    <p>Terminals: 1, 4, 5, 7, 8</p>
                  </div>
                  <div className="airport">
                    <h5>Domestic Airport (LGA)</h5>
                    <p>Distance: 15 miles • 30-45 minutes</p>
                    <p>Terminals: A, B, C, D</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeMode === 'public' && (
            <div className="transit-map">
              <h4>🚇 Public Transit Map</h4>
              <div className="map-placeholder">
                <div className="map-overlay">
                  <div className="station hotel">🏨 Hotel</div>
                  <div className="station subway" style={{ top: '30%', left: '40%' }}>M</div>
                  <div className="station bus" style={{ top: '60%', left: '20%' }}>B</div>
                  <div className="station train" style={{ top: '40%', left: '70%' }}>T</div>
                </div>
                <p>Interactive transit map with routes and schedules</p>
              </div>
              <div className="transit-tips">
                <h5>💡 Transit Tips</h5>
                <ul>
                  <li>Purchase metro cards at hotel concierge</li>
                  <li>Buses accept exact change only</li>
                  <li>Download transit app for real-time updates</li>
                  <li>Free hotel shuttle to nearest subway station</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="transportation-booking">
          <div className="booking-header">
            <h3>🚗 Book Transportation</h3>
            <p>Pre-book your transportation for a seamless arrival</p>
          </div>
          <form className="booking-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Service Type</label>
                <select>
                  <option>Select transportation type</option>
                  <option>Airport Pickup</option>
                  <option>Airport Drop-off</option>
                  <option>Round Trip</option>
                  <option>City Tour</option>
                  <option>Car Rental</option>
                </select>
              </div>
              <div className="form-group">
                <label>Pickup Date & Time</label>
                <input type="datetime-local" />
              </div>
              <div className="form-group">
                <label>Number of Passengers</label>
                <input type="number" min="1" max="10" defaultValue="1" />
              </div>
              <div className="form-group">
                <label>Vehicle Preference</label>
                <select>
                  <option>Standard Sedan</option>
                  <option>SUV</option>
                  <option>Van</option>
                  <option>Luxury Car</option>
                  <option>Limousine</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Special Requests</label>
              <textarea placeholder="Flight number, special needs, child seats, etc." rows="3" />
            </div>
            <button type="submit" className="btn-primary">Request Booking</button>
          </form>
        </div>

        <div className="transportation-partners">
          <h3>Our Transportation Partners</h3>
          <div className="partners-grid">
            <div className="partner">
              <div className="partner-icon">🚖</div>
              <h4>City Taxi Co.</h4>
              <p>24/7 reliable taxi service</p>
            </div>
            <div className="partner">
              <div className="partner-icon">🚗</div>
              <h4>Luxury Rides</h4>
              <p>Premium chauffeur service</p>
            </div>
            <div className="partner">
              <div className="partner-icon">🚙</div>
              <h4>National Rentals</h4>
              <p>Car rental partner</p>
            </div>
            <div className="partner">
              <div className="partner-icon">🚌</div>
              <h4>City Tours Inc.</h4>
              <p>Sightseeing tours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transportation;