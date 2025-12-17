import React, { useState } from 'react';
import './BusinessTravelers.css';

const BusinessTravelers = () => {
  const [activeTab, setActiveTab] = useState('facilities');

  const facilities = [
    {
      icon: '💼',
      title: 'Business Center',
      description: '24/7 access with computers, printers, and secretarial services',
      hours: '24 Hours',
      location: 'Lobby Level'
    },
    {
      icon: '📞',
      title: 'Video Conference Rooms',
      description: 'HD video conferencing with international calling',
      capacity: '2-20 people',
      equipment: 'Polycom, Zoom, Teams'
    },
    {
      icon: '📶',
      title: 'High-Speed Internet',
      description: 'Gigabit fiber optic with VPN access',
      speed: '1 Gbps',
      coverage: 'Entire property'
    },
    {
      icon: '📋',
      title: 'Meeting Rooms',
      description: 'Various sizes with AV equipment and catering',
      sizes: '4-100 persons',
      amenities: 'Whiteboards, projectors'
    }
  ];

  const services = [
    {
      title: 'Express Check-in/out',
      description: 'Dedicated business traveler desk',
      time: '5 minutes'
    },
    {
      title: 'Mobile Office Setup',
      description: 'Laptop, monitor, and office supplies in-room',
      fee: 'Complimentary'
    },
    {
      title: 'Shipping & Receiving',
      description: 'Package handling and forwarding service',
      hours: '9 AM - 6 PM'
    },
    {
      title: 'Corporate Rates',
      description: 'Special rates for corporate clients',
      discount: 'Up to 25% off'
    }
  ];

  const packages = [
    {
      name: 'Executive Package',
      price: '$299/night',
      includes: [
        'Suite upgrade',
        'Breakfast buffet',
        '2-hour meeting room',
        'Airport transfers',
        'Evening cocktails'
      ]
    },
    {
      name: 'Corporate Retreat',
      price: 'Custom Quote',
      includes: [
        '10+ rooms block',
        'Conference facilities',
        'Team building activities',
        'Catering services',
        'AV equipment'
      ]
    }
  ];

  return (
    <section className="business-travelers" id="business">
      <div className="container">
        <div className="business-header">
          <div>
            <h2 className="section-title">Business Travelers</h2>
            <p className="section-subtitle">Productive stays for corporate guests</p>
          </div>
          <div className="business-badge">
            <span className="badge-icon">🏢</span>
            <span>Corporate Partner</span>
          </div>
        </div>

        <div className="business-tabs">
          <button 
            className={`tab-btn ${activeTab === 'facilities' ? 'active' : ''}`}
            onClick={() => setActiveTab('facilities')}
          >
            Facilities
          </button>
          <button 
            className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            Services
          </button>
          <button 
            className={`tab-btn ${activeTab === 'packages' ? 'active' : ''}`}
            onClick={() => setActiveTab('packages')}
          >
            Packages
          </button>
          <button 
            className={`tab-btn ${activeTab === 'network' ? 'active' : ''}`}
            onClick={() => setActiveTab('network')}
          >
            Network
          </button>
        </div>

        {activeTab === 'facilities' && (
          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <div className="facility-icon">{facility.icon}</div>
                <div className="facility-content">
                  <h3>{facility.title}</h3>
                  <p>{facility.description}</p>
                  <div className="facility-details">
                    {facility.hours && (
                      <div className="detail">
                        <strong>Hours:</strong> {facility.hours}
                      </div>
                    )}
                    {facility.location && (
                      <div className="detail">
                        <strong>Location:</strong> {facility.location}
                      </div>
                    )}
                    {facility.capacity && (
                      <div className="detail">
                        <strong>Capacity:</strong> {facility.capacity}
                      </div>
                    )}
                    {facility.equipment && (
                      <div className="detail">
                        <strong>Equipment:</strong> {facility.equipment}
                      </div>
                    )}
                    {facility.speed && (
                      <div className="detail">
                        <strong>Speed:</strong> {facility.speed}
                      </div>
                    )}
                    {facility.coverage && (
                      <div className="detail">
                        <strong>Coverage:</strong> {facility.coverage}
                      </div>
                    )}
                    {facility.sizes && (
                      <div className="detail">
                        <strong>Sizes:</strong> {facility.sizes}
                      </div>
                    )}
                    {facility.amenities && (
                      <div className="detail">
                        <strong>Amenities:</strong> {facility.amenities}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services-section">
            <div className="services-grid">
              {services.map((service, index) => (
                <div key={index} className="service-card">
                  <div className="service-header">
                    <h3>{service.title}</h3>
                    {service.fee && <span className="service-fee">{service.fee}</span>}
                  </div>
                  <p>{service.description}</p>
                  {service.time && (
                    <div className="service-time">
                      <span>⏱️ {service.time}</span>
                    </div>
                  )}
                  {service.hours && (
                    <div className="service-hours">
                      <span>🕘 {service.hours}</span>
                    </div>
                  )}
                  {service.discount && (
                    <div className="service-discount">
                      <span>💼 {service.discount}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'packages' && (
          <div className="packages-section">
            <div className="packages-grid">
              {packages.map((pkg, index) => (
                <div key={index} className="package-card">
                  <div className="package-header">
                    <h3>{pkg.name}</h3>
                    <div className="package-price">{pkg.price}</div>
                  </div>
                  <div className="package-includes">
                    <h4>Includes:</h4>
                    <ul>
                      {pkg.includes.map((item, idx) => (
                        <li key={idx}>✓ {item}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="btn-primary">Request Quote</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="network-section">
            <div className="network-content">
              <div className="network-intro">
                <h3>Corporate Network</h3>
                <p>Join our corporate partnership program for exclusive benefits and streamlined booking.</p>
              </div>
              
              <div className="network-benefits">
                <h4>Partnership Benefits</h4>
                <div className="benefits-grid">
                  <div className="benefit">
                    <div className="benefit-icon">📊</div>
                    <h5>Volume Discounts</h5>
                    <p>Higher discounts for larger room blocks</p>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">👤</div>
                    <h5>Dedicated Account Manager</h5>
                    <p>Personalized service for your company</p>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">🧾</div>
                    <h5>Consolidated Billing</h5>
                    <p>Monthly invoices for all employees</p>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">🚀</div>
                    <h5>Priority Availability</h5>
                    <p>Guanteed room availability</p>
                  </div>
                </div>
              </div>
              
              <div className="network-form">
                <h4>Become a Corporate Partner</h4>
                <form>
                  <div className="form-row">
                    <input type="text" placeholder="Company Name" />
                    <input type="email" placeholder="Work Email" />
                  </div>
                  <div className="form-row">
                    <input type="text" placeholder="Contact Person" />
                    <input type="tel" placeholder="Phone Number" />
                  </div>
                  <div className="form-row">
                    <input type="number" placeholder="Estimated Rooms/Month" />
                    <select>
                      <option>Select Industry</option>
                      <option>Technology</option>
                      <option>Finance</option>
                      <option>Healthcare</option>
                      <option>Consulting</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <button type="submit" className="btn-primary">Submit Application</button>
                </form>
              </div>
            </div>
          </div>
        )}

        <div className="business-cta">
          <div className="cta-content">
            <h3>Need to Book Multiple Rooms?</h3>
            <p>Contact our group sales team for special corporate rates and arrangements.</p>
          </div>
          <button className="btn-primary">Contact Group Sales</button>
        </div>
      </div>
    </section>
  );
};

export default BusinessTravelers;