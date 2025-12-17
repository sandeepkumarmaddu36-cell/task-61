import React, { useState } from 'react';
import './NewsletterSignup.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      setLoading(false);
      setEmail('');
      
      // Reset after 5 seconds
      setTimeout(() => setSubscribed(false), 5000);
    }, 1000);
  };

  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <h2>Stay Updated</h2>
        <p>Subscribe to our newsletter for exclusive offers and updates</p>
        
        {subscribed ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Thank You!</h3>
            <p>You've been successfully subscribed to our newsletter.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={loading}
              />
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
            <small className="privacy-note">
              We respect your privacy. Unsubscribe at any time.
            </small>
          </form>
        )}
        
        <div className="newsletter-benefits">
          <div className="benefit">
            <span>🎁</span>
            <p>Exclusive discounts</p>
          </div>
          <div className="benefit">
            <span>✨</span>
            <p>First access to deals</p>
          </div>
          <div className="benefit">
            <span>📰</span>
            <p>Latest hotel news</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;