import React, { useState } from 'react';
import './PetFriendly.css';

const PetFriendly = () => {
  const [activeSection, setActiveSection] = useState('amenities');

  const petAmenities = [
    {
      icon: '🛏️',
      title: 'Pet Beds',
      description: 'Orthopedic beds in all pet-friendly rooms'
    },
    {
      icon: '🍽️',
      title: 'Food & Water Bowls',
      description: 'Stainless steel bowls provided'
    },
    {
      icon: '🧸',
      title: 'Welcome Kit',
      description: 'Treats, toys, and waste bags'
    },
    {
      icon: '🚿',
      title: 'Grooming Station',
      description: 'Outdoor bathing area with dryer'
    }
  ];

  const petServices = [
    {
      service: 'Pet Sitting',
      price: '$25/hour',
      description: 'Certified pet sitters available',
      hours: '8AM-10PM'
    },
    {
      service: 'Dog Walking',
      price: '$20/walk',
      description: '30-minute neighborhood walks',
      schedule: '3x daily'
    },
    {
      service: 'Grooming',
      price: 'From $50',
      description: 'Full grooming services',
      by: 'Appointment only'
    },
    {
      service: 'Vet On Call',
      price: 'Emergency',
      description: '24/7 veterinary service',
      contact: 'Hotel extension 911'
    }
  ];

  const rules = [
    'Pets must be leashed in public areas',
    'Maximum 2 pets per room',
    'Pets cannot be left unattended',
    'Current vaccination records required',
    'Weight limit: 50 lbs per pet',
    'Additional $50 cleaning fee applies'
  ];

  const nearby = [
    {
      name: 'Central Park',
      distance: '0.3 miles',
      type: 'Dog Park & Trails',
      description: 'Off-leash hours: 6-9AM, 9PM-midnight'
    },
    {
      name: 'Paws & Relax',
      distance: '0.5 miles',
      type: 'Pet Store & Spa',
      description: 'Premium pet supplies and self-wash'
    },
    {
      name: 'Veterinary Clinic',
      distance: '0.7 miles',
      type: '24/7 Emergency',
      description: 'Full-service veterinary hospital'
    },
    {
      name: 'Bark Avenue Cafe',
      distance: '0.4 miles',
      type: 'Pet-friendly Cafe',
      description: 'Outdoor seating with pet menu'
    }
  ];

  return (
    <section className="pet-friendly" id="pets">
      <div className="container">
        <div className="pet-header">
          <div>
            <h2 className="section-title">Pet Friendly</h2>
            <p className="section-subtitle">Bring your furry friends along!</p>
          </div>
          <div className="pet-certification">
            <div className="cert-icon">🐾</div>
            <div>
              <h3>Pet Friendly Certified</h3>
              <p>By International Pet & Travel Association</p>
            </div>
          </div>
        </div>

        <div className="pet-navigation">
          <button 
            className={`nav-btn ${activeSection === 'amenities' ? 'active' : ''}`}
            onClick={() => setActiveSection('amenities')}
          >
            Pet Amenities
          </button>
          <button 
            className={`nav-btn ${activeSection === 'services' ? 'active' : ''}`}
            onClick={() => setActiveSection('services')}
          >
            Pet Services
          </button>
          <button 
            className={`nav-btn ${activeSection === 'rules' ? 'active' : ''}`}
            onClick={() => setActiveSection('rules')}
          >
            House Rules
          </button>
          <button 
            className={`nav-btn ${activeSection === 'nearby' ? 'active' : ''}`}
            onClick={() => setActiveSection('nearby')}
          >
            Nearby Pet Places
          </button>
        </div>

        {activeSection === 'amenities' && (
          <div className="amenities-section">
            <div className="amenities-intro">
              <p>We welcome your four-legged family members with special amenities designed for their comfort and enjoyment.</p>
            </div>
            <div className="amenities-grid">
              {petAmenities.map((amenity, index) => (
                <div key={index} className="amenity-card">
                  <div className="amenity-icon">{amenity.icon}</div>
                  <div className="amenity-content">
                    <h3>{amenity.title}</h3>
                    <p>{amenity.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pet-room-showcase">
              <div className="showcase-content">
                <h3>Pet-Friendly Rooms</h3>
                <p>Special rooms with easy outdoor access, tile floors, and pet gates. Choose from ground floor or balcony options.</p>
                <div className="room-features">
                </div>
                <button className="btn-primary">View Pet Rooms</button>
              </div>
              <div className="showcase-image">
                <div className="image-placeholder">
                  <div className="image-overlay">
                    <span>Pet enjoying our special bed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'services' && (
          <div className="services-section">
            <div className="services-grid">
              {petServices.map((service, index) => (
                <div key={index} className="service-card">
                  <div className="service-header">
                    <h3>{service.service}</h3>
                    <div className="service-price">{service.price}</div>
                  </div>
                  <p>{service.description}</p>
                  <div className="service-details">
                    {service.hours && (
                      <div className="detail">
                        <strong>Hours:</strong> {service.hours}
                      </div>
                    )}
                    {service.schedule && (
                      <div className="detail">
                        <strong>Schedule:</strong> {service.schedule}
                      </div>
                    )}
                    {service.by && (
                      <div className="detail">
                        <strong>By:</strong> {service.by}
                      </div>
                    )}
                    {service.contact && (
                      <div className="detail">
                        <strong>Contact:</strong> {service.contact}
                      </div>
                    )}
                  </div>
                  <button className="book-service">Book Service</button>
                </div>
              ))}
            </div>
            <div className="emergency-info">
              <div className="emergency-icon">🚨</div>
              <div className="emergency-content">
                <h3>Emergency Pet Care</h3>
                <p>24/7 emergency veterinary contact and pet first aid kit available at front desk.</p>
                <button className="emergency-btn">Emergency Contacts</button>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'rules' && (
          <div className="rules-section">
            <div className="rules-header">
              <h3>Pet Policy & House Rules</h3>
              <div className="policy-badge">Updated 2024</div>
            </div>
            <div className="rules-grid">
              <div className="rules-list">
                <h4>Important Rules</h4>
                <ul>
                  {rules.map((rule, index) => (
                    <li key={index}>• {rule}</li>
                  ))}
                </ul>
              </div>
              <div className="fees-info">
                <h4>Fees & Charges</h4>
                <div className="fee-item">
                  <span className="fee-name">Pet Fee</span>
                  <span className="fee-amount">$50 per stay</span>
                </div>
                <div className="fee-item">
                  <span className="fee-name">Additional Pet</span>
                  <span className="fee-amount">+$25</span>
                </div>
                <div className="fee-item">
                  <span className="fee-name">Damage Deposit</span>
                  <span className="fee-amount">$200 (refundable)</span>
                </div>
                <div className="fee-item">
                  <span className="fee-name">Pet Sitting</span>
                  <span className="fee-amount">$25/hour</span>
                </div>
              </div>
            </div>
            <div className="vaccination-requirement">
              <h4>📋 Vaccination Requirements</h4>
              <p>All pets must have current vaccinations for Rabies, DHPP (dogs), and FVRCP (cats). Documentation must be presented at check-in.</p>
              <button className="btn-outline">Download Vaccination Form</button>
            </div>
          </div>
        )}

        {activeSection === 'nearby' && (
          <div className="nearby-section">
            <div className="nearby-map">
              <div className="map-placeholder">
                <div className="map-markers">
                  <div className="marker hotel">🏨</div>
                  <div className="marker park" style={{ top: '30%', left: '40%' }}>🌳</div>
                  <div className="marker store" style={{ top: '50%', left: '60%' }}>🛒</div>
                  <div className="marker vet" style={{ top: '70%', left: '30%' }}>🏥</div>
                  <div className="marker cafe" style={{ top: '40%', left: '20%' }}>☕</div>
                </div>
                <p>Interactive map of nearby pet-friendly locations</p>
              </div>
            </div>
            <div className="nearby-places">
              {nearby.map((place, index) => (
                <div key={index} className="place-card">
                  <div className="place-header">
                    <h4>{place.name}</h4>
                    <span className="place-distance">{place.distance}</span>
                  </div>
                  <div className="place-type">{place.type}</div>
                  <p>{place.description}</p>
                  <button className="get-directions">Get Directions</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pet-testimonials">
          <h3>Happy Pets & Owners</h3>
          <div className="testimonials-grid">
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"My golden retriever absolutely loved the welcome treat basket and the special dog bed. The pet walking service was a lifesaver!"</p>
                <div className="testimonial-author">
                  <span className="author-name">Sarah & Max</span>
                  <span className="pet-type">Golden Retriever</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"As cat owners, we appreciated the quiet pet floor and the grooming station. The staff was incredibly accommodating."</p>
                <div className="testimonial-author">
                  <span className="author-name">Michael & Luna</span>
                  <span className="pet-type">Siamese Cat</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PetFriendly;