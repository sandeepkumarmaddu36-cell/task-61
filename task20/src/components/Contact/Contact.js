import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="container">
        <h2>Contact Us</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>We're here to help you plan your perfect stay. Reach out to us with any questions or to make a reservation.</p>
            <div className="contact-details">
              <div className="contact-item">
                <h4>📍 Address</h4>
                <p>123 Luxury Avenue<br />Downtown City, ST 12345</p>
              </div>
              <div className="contact-item">
                <h4>📞 Phone</h4>
                <p>(555) 123-4567</p>
              </div>
              <div className="contact-item">
                <h4>✉️ Email</h4>
                <p>info@grandplazahotel.com</p>
              </div>
              <div className="contact-item">
                <h4>🕒 Hours</h4>
                <p>24/7 Front Desk</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <h3>Send us a Message</h3>
            <form>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
