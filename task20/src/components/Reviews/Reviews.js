import React from 'react';
import { Link } from 'react-router-dom';
import './Reviews.css';

const Reviews = () => {
  return (
    <section className="reviews">
      <div className="container">
        <h2>Guest Reviews</h2>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>"Amazing experience! The staff was incredibly welcoming and the rooms were spotless."</p>
            <cite>- John Doe</cite>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>"Perfect location and excellent amenities. Will definitely return!"</p>
            <cite>- Jane Smith</cite>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★☆</div>
            <p>"Great hotel with comfortable beds and delicious breakfast."</p>
            <cite>- Mike Johnson</cite>
          </div>
        </div>
        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
