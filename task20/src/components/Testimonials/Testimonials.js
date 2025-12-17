import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Business Traveler",
      rating: 5,
      text: "Absolutely stunning hotel! The service was impeccable and the rooms were beautifully designed. Will definitely return.",
      image: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Honeymooner",
      rating: 5,
      text: "Perfect romantic getaway. The sunset view from our balcony was unforgettable. Staff went above and beyond.",
      image: "https://randomuser.me/api/portraits/men/54.jpg"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Family Vacation",
      rating: 5,
      text: "Great for families! Kids loved the pool and the children's activities. Spacious rooms and excellent food.",
      image: "https://randomuser.me/api/portraits/women/65.jpg"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">Guest Testimonials</h2>
        <p className="section-subtitle">What our guests say about us</p>

        <div className="testimonials-navigation">
          <span className="nav-arrow">‹</span>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <img src={testimonial.image} alt={testimonial.name} />
                <div>
                  <h3>{testimonial.name}</h3>
                  <p className="role">{testimonial.role}</p>
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
              </div>
              <blockquote>
                "{testimonial.text}"
              </blockquote>
            </div>
          ))}
        </div>

        <div className="testimonials-navigation">
          <span className="nav-arrow">›</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
