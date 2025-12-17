import React, { useState } from 'react';
import './EventsConferences.css';

const eventTypes = ['All Events', 'Conferences', 'Weddings', 'Parties', 'Meetings'];

const events = [
  {
    id: 1,
    type: 'Conferences',
    title: 'Tech Summit 2024',
    date: 'Dec 15-17, 2024',
    capacity: '500 attendees',
    description: 'Annual technology conference featuring industry leaders',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: ['High-speed WiFi', 'AV Equipment', 'Catering', 'Breakout Rooms'],
    status: 'Available'
  },
  {
    id: 2,
    type: 'Weddings',
    title: 'Grand Ballroom Wedding',
    date: 'Flexible Dates',
    capacity: '300 guests',
    description: 'Luxurious wedding venue with custom decoration options',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: ['Floral Arrangements', 'Wedding Cake', 'Photography', 'DJ Service'],
    status: 'Available'
  },
  {
    id: 3,
    type: 'Meetings',
    title: 'Executive Board Meeting',
    date: 'Daily Availability',
    capacity: '50 attendees',
    description: 'State-of-the-art meeting rooms for corporate events',
    image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: ['Video Conferencing', 'Whiteboards', 'Refreshments', 'Secretarial Service'],
    status: 'Available'
  },
  {
    id: 4,
    type: 'Parties',
    title: 'New Year\'s Eve Gala',
    date: 'Dec 31, 2024',
    capacity: '400 guests',
    description: 'Exclusive New Year celebration with live entertainment',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    features: ['Live Band', 'Fireworks', 'Gourmet Buffet', 'Open Bar'],
    status: 'Limited Availability'
  }
];

const EventsConferences = () => {
  const [activeFilter, setActiveFilter] = useState('All Events');
  const [inquiryOpen, setInquiryOpen] = useState(null);

  const filteredEvents = activeFilter === 'All Events' 
    ? events 
    : events.filter(event => event.type === activeFilter);

  const EventCard = ({ event }) => (
    <div className="event-card">
      <div className="event-image">
        <img src={event.image} alt={event.title} />
        <div className="event-type">{event.type}</div>
        {event.status === 'Limited Availability' && (
          <div className="event-badge">Limited</div>
        )}
      </div>
      
      <div className="event-content">
        <h3>{event.title}</h3>
        <div className="event-meta">
          <div className="meta-item">
            <span className="meta-icon">📅</span>
            <span>{event.date}</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">👥</span>
            <span>{event.capacity}</span>
          </div>
        </div>
        
        <p className="event-description">{event.description}</p>
        
        <div className="event-features">
          <h4>Included Features:</h4>
          <div className="features-grid">
            {event.features.map((feature, index) => (
              <span key={index} className="feature-tag">
                {feature}
              </span>
            ))}
          </div>
        </div>
        
        <div className="event-actions">
          <button 
            className="btn-primary"
            onClick={() => setInquiryOpen(event.id)}
          >
            Request Quote
          </button>
          <button className="btn-outline">
            📋 View Floor Plan
          </button>
        </div>
      </div>
      
      {inquiryOpen === event.id && (
        <div className="inquiry-form">
          <h4>Inquire About {event.title}</h4>
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Inquiry submitted! We will contact you soon.');
            setInquiryOpen(null);
          }}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <input type="date" placeholder="Event Date" required />
              <input type="number" placeholder="Number of Guests" required />
            </div>
            <textarea 
              placeholder="Additional requirements or questions..." 
              rows="3"
            />
            <div className="form-actions">
              <button type="submit" className="btn-primary">Submit Inquiry</button>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setInquiryOpen(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );

  return (
    <section className="events-conferences" id="events">
      <div className="container">
        <h2 className="section-title">Events & Conferences</h2>
        <p className="section-subtitle">Host your memorable events in our luxurious venues</p>
        
        <div className="event-filters">
          {eventTypes.map(type => (
            <button
              key={type}
              className={`filter-btn ${activeFilter === type ? 'active' : ''}`}
              onClick={() => setActiveFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
        
        <div className="events-grid">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        
        <div className="event-stats">
          <div className="stat-card">
            <div className="stat-number">15+</div>
            <div className="stat-label">Event Spaces</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Event Support</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Events Hosted</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Event Partners</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsConferences;