import React, { useState } from 'react';
import './SpecialOffers.css';

const offers = [
  {
    id: 1,
    title: "Weekend Getaway",
    description: "Enjoy 20% off your weekend stay with complimentary breakfast",
    discount: "20% OFF",
    code: "WEEKEND20",
    validUntil: "2024-12-31",
    conditions: ["Minimum 2-night stay", "Valid Friday-Sunday"]
  },
  {
    id: 2,
    title: "Honeymoon Package",
    description: "Luxury package with champagne, spa access, and romantic dinner",
    discount: "Special Package",
    code: "LOVE2024",
    validUntil: "2024-12-31",
    conditions: ["Honeymoon certificate required", "Includes couple's massage"]
  },
  {
    id: 3,
    title: "Early Bird Booking",
    description: "Book 30 days in advance and save 15% on any room",
    discount: "15% OFF",
    code: "EARLY15",
    validUntil: "2024-12-31",
    conditions: ["Book at least 30 days ahead", "Non-refundable"]
  }
];

const SpecialOffers = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section className="special-offers">
      <div className="container">
        <h2 className="section-title">Special Offers & Packages</h2>
        <p className="section-subtitle">Exclusive deals for your perfect stay</p>
        
        <div className="offers-grid">
          {offers.map(offer => (
            <div key={offer.id} className="offer-card">
              <div className="offer-badge">{offer.discount}</div>
              <div className="offer-content">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                
                <div className="offer-conditions">
                  <h4>Conditions:</h4>
                  <ul>
                    {offer.conditions.map((condition, index) => (
                      <li key={index}>{condition}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="offer-code">
                  <strong>Promo Code:</strong>
                  <div className="code-display">
                    <span className="code">{offer.code}</span>
                    <button 
                      className="copy-btn"
                      onClick={() => copyToClipboard(offer.code)}
                    >
                      {copiedCode === offer.code ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <small>Valid until: {offer.validUntil}</small>
                </div>
                
                <button className="btn-primary">Book This Offer</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;