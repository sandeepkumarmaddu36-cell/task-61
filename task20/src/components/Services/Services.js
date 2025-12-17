import React from 'react';
import './Services.css';

const services = [
  {
    icon: '🛎️',
    title: 'Concierge Service',
    description: '24/7 concierge to assist with reservations, tickets, and recommendations'
  },
  {
    icon: '🚗',
    title: 'Airport Transfer',
    description: 'Complimentary airport pickup and drop-off for all guests'
  },
  {
    icon: '🐕',
    title: 'Pet Friendly',
    description: 'Special amenities for your furry friends, including pet beds and bowls'
  },
  {
    icon: '💼',
    title: 'Business Center',
    description: 'Fully equipped business center with meeting rooms and printing services'
  },
  {
    icon: '🧺',
    title: 'Laundry Service',
    description: 'Same-day laundry and dry cleaning services available'
  },
  {
    icon: '🍽️',
    title: 'Room Service',
    description: '24-hour room service with extensive menu options'
  }
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Additional Services</h2>
        <p className="section-subtitle">Enhance your stay with our premium services</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;