import React, { useState, useEffect } from 'react';
import './TestimonialsSlider.css';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Business Traveler",
    text: "Absolutely stunning hotel! The service was impeccable and the rooms were beautifully designed. Will definitely return.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/32.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Honeymooner",
    text: "Perfect romantic getaway. The sunset view from our balcony was unforgettable. Staff went above and beyond.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/54.jpg"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Family Vacation",
    text: "Great for families! Kids loved the pool and the children's activities. Spacious rooms and excellent food.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

const TestimonialsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials-slider">
      <div className="container">
        <h2 className="section-title">Guest Testimonials</h2>
        <p className="section-subtitle">What our guests say about us</p>
        
        <div className="slider-container">
          <button className="slider-btn prev" onClick={prevSlide}>‹</button>
          
          <div className="slider">
            <div className="slider-track" style={{ 
              transform: `translateX(-${currentIndex * 100}%)` 
            }}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="slide">
                  <div className="testimonial-card">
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
                </div>
              ))}
            </div>
          </div>
          
          <button className="slider-btn next" onClick={nextSlide}>›</button>
        </div>
        
        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;