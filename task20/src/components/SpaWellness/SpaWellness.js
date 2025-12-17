import React, { useState } from 'react';
import './SpaWellness.css';

const treatments = [
  {
    id: 1,
    category: 'Massages',
    title: 'Swedish Relaxation Massage',
    duration: '60 mins',
    price: '$120',
    description: 'Gentle, flowing strokes to ease muscle tension and promote relaxation',
    benefits: ['Stress Relief', 'Improved Circulation', 'Muscle Relaxation'],
    popular: true
  },
  {
    id: 2,
    category: 'Massages',
    title: 'Deep Tissue Therapy',
    duration: '75 mins',
    price: '$150',
    description: 'Targets deeper layers of muscle and connective tissue',
    benefits: ['Chronic Pain Relief', 'Injury Recovery', 'Posture Improvement'],
    popular: true
  },
  {
    id: 3,
    category: 'Facials',
    title: 'Diamond Radiance Facial',
    duration: '90 mins',
    price: '$180',
    description: 'Luxury facial using diamond-tip microdermabrasion',
    benefits: ['Skin Rejuvenation', 'Reduced Fine Lines', 'Even Skin Tone'],
    popular: false
  },
  {
    id: 4,
    category: 'Wellness',
    title: 'Hot Stone Therapy',
    duration: '90 mins',
    price: '$160',
    description: 'Warm stones placed on key points of the body for deep relaxation',
    benefits: ['Muscle Relaxation', 'Improved Sleep', 'Toxin Release'],
    popular: true
  }
];

const facilities = [
  { icon: '🏊', name: 'Hydrotherapy Pool', status: 'Available' },
  { icon: '🧖', name: 'Sauna & Steam Room', status: 'Available' },
  { icon: '💆', name: 'Treatment Rooms', status: 'Available' },
  { icon: '🧘', name: 'Yoga Studio', status: 'Available' },
  { icon: '👥', name: 'Couples Suite', status: 'Reserved' },
  { icon: '💅', name: 'Nail Salon', status: 'Available' }
];

const SpaWellness = () => {
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [selectedDate, setSelectedDate] = useState('');

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

  const handleBookNow = (treatment) => {
    setSelectedTreatment(treatment);
  };

  return (
    <section className="spa-wellness" id="spa">
      <div className="container">
        <div className="spa-header">
          <div>
            <h2 className="section-title">Spa & Wellness Center</h2>
            <p className="section-subtitle">Rejuvenate your mind, body, and soul</p>
          </div>
          <div className="spa-status">
            <div className="status-indicator available"></div>
            <span>Open Now • Closes at 10:00 PM</span>
          </div>
        </div>
        
        <div className="spa-content">
          <div className="treatments-section">
            <h3>Signature Treatments</h3>
            <div className="treatments-grid">
              {treatments.map(treatment => (
                <div 
                  key={treatment.id} 
                  className={`treatment-card ${treatment.popular ? 'popular' : ''}`}
                >
                  {treatment.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}
                  <div className="treatment-header">
                    <h4>{treatment.title}</h4>
                    <div className="treatment-meta">
                      <span className="duration">{treatment.duration}</span>
                      <span className="price">{treatment.price}</span>
                    </div>
                  </div>
                  <p className="treatment-description">{treatment.description}</p>
                  <div className="treatment-benefits">
                    {treatment.benefits.map((benefit, index) => (
                      <span key={index} className="benefit-tag">✓ {benefit}</span>
                    ))}
                  </div>
                  <button 
                    className="btn-primary"
                    onClick={() => handleBookNow(treatment)}
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="facilities-section">
            <h3>Wellness Facilities</h3>
            <div className="facilities-grid">
              {facilities.map((facility, index) => (
                <div key={index} className="facility-card">
                  <div className="facility-icon">{facility.icon}</div>
                  <div className="facility-info">
                    <h4>{facility.name}</h4>
                    <div className={`facility-status ${facility.status === 'Available' ? 'available' : 'reserved'}`}>
                      {facility.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="spa-packages">
              <h4>Wellness Packages</h4>
              <div className="package-card">
                <div className="package-header">
                  <h5>Ultimate Relaxation Day</h5>
                  <span className="package-price">$350</span>
                </div>
                <p>Includes: Massage, Facial, Manicure, Pedicure, and Lunch</p>
                <button className="btn-outline">View Package Details</button>
              </div>
            </div>
          </div>
        </div>
        
        {selectedTreatment && (
          <div className="booking-modal-overlay">
            <div className="booking-modal">
              <div className="modal-header">
                <h3>Book {selectedTreatment.title}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setSelectedTreatment(null)}
                >
                  ×
                </button>
              </div>
              
              <div className="modal-content">
                <div className="treatment-summary">
                  <div>
                    <strong>Duration:</strong> {selectedTreatment.duration}
                  </div>
                  <div>
                    <strong>Price:</strong> {selectedTreatment.price}
                  </div>
                </div>
                
                <form className="booking-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Select Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Select Time</label>
                      <div className="time-slots">
                        {timeSlots.map(time => (
                          <button
                            key={time}
                            type="button"
                            className={`time-slot ${bookingTime === time ? 'selected' : ''}`}
                            onClick={() => setBookingTime(time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label>Special Requests</label>
                    <textarea 
                      placeholder="Any allergies, injuries, or specific areas to focus on..."
                      rows="3"
                    />
                  </div>
                  
                  <div className="form-actions">
                    <button type="submit" className="btn-primary">
                      Confirm Booking - {selectedTreatment.price}
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary"
                      onClick={() => setSelectedTreatment(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SpaWellness;