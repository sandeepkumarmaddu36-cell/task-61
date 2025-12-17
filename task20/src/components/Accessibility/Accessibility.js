import React from 'react';
import './Accessibility.css';

const Accessibility = () => {
  const accessibilityFeatures = [
    {
      category: 'Physical Access',
      features: [
        { icon: '♿', name: 'Wheelchair Ramps', description: 'All entrances and common areas' },
        { icon: '🚪', name: 'Wider Doorways', description: 'Minimum 32-inch width for rooms' },
        { icon: '🛗', name: 'Accessible Elevators', description: 'Braille buttons, audio announcements' },
        { icon: '🚽', name: 'ADA Compliant Bathrooms', description: 'Grab bars, roll-in showers' }
      ]
    },
    {
      category: 'Visual Assistance',
      features: [
        { icon: '🔊', name: 'Audio Guides', description: 'Available in multiple languages' },
        { icon: '📝', name: 'Braille Signage', description: 'Room numbers and facility signs' },
        { icon: '📞', name: 'Talking Phones', description: 'Emergency and room service' },
        { icon: '🐕', name: 'Service Animal Friendly', description: 'No extra charges' }
      ]
    },
    {
      category: 'Hearing Assistance',
      features: [
        { icon: '📺', name: 'Closed Caption TV', description: 'All in-room televisions' },
        { icon: '🔔', name: 'Visual Alerts', description: 'Doorbell, fire alarm, phone' },
        { icon: '📱', name: 'Vibrating Alarms', description: 'Available upon request' },
        { icon: '👂', name: 'Hearing Aid Compatible', description: 'Amplified phones' }
      ]
    },
    {
      category: 'Additional Services',
      features: [
        { icon: '👨‍🦽', name: 'Mobility Equipment', description: 'Wheelchairs, walkers available' },
        { icon: '📋', name: 'Accessible Tours', description: 'Customized for special needs' },
        { icon: '👨‍⚕️', name: 'Medical Support', description: '24/7 on-call assistance' },
        { icon: '🍽️', name: 'Special Dietary', description: 'Allergies and restrictions' }
      ]
    }
  ];

  return (
    <section className="accessibility" id="accessibility">
      <div className="container">
        <div className="accessibility-header">
          <h2 className="section-title">Accessibility Features</h2>
          <div className="accessibility-certification">
            <div className="cert-badge">♿</div>
            <div>
              <h3>AAA Certified</h3>
              <p>Highest level of accessibility standards</p>
            </div>
          </div>
        </div>
        
        <div className="accessibility-intro">
          <p>We are committed to providing an accessible and welcoming environment for all guests. Our hotel meets or exceeds ADA requirements and offers a range of services to ensure a comfortable stay for everyone.</p>
        </div>
        
        <div className="accessibility-grid">
          {accessibilityFeatures.map((category, index) => (
            <div key={index} className="accessibility-category">
              <h3>{category.category}</h3>
              <div className="features-list">
                {category.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <div className="feature-icon">{feature.icon}</div>
                    <div className="feature-content">
                      <h4>{feature.name}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="accessibility-cta">
          <div className="cta-content">
            <h3>Need Special Arrangements?</h3>
            <p>Contact our Accessibility Coordinator to discuss your specific needs</p>
          </div>
          <div className="cta-actions">
            <button className="btn-primary">Contact Coordinator</button>
            <button className="btn-outline">Download Accessibility Guide (PDF)</button>
          </div>
        </div>
        
        <div className="accessibility-video">
          <h3>Virtual Access Tour</h3>
          <div className="video-container">
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>Video: Navigating our accessible facilities</p>
            </div>
          </div>
          <div className="video-caption">
            <p>Watch our guide to accessible features including room layouts, bathroom facilities, and common area access points.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accessibility;