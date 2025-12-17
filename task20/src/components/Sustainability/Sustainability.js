import React, { useState } from 'react';
import './Sustainability.css';

const Sustainability = () => {
  const [activeTab, setActiveTab] = useState('initiatives');

  const initiatives = [
    {
      icon: '♻️',
      title: 'Waste Reduction',
      description: 'Zero single-use plastics, comprehensive recycling program',
      impact: 'Reduced waste by 65% since 2020'
    },
    {
      icon: '💡',
      title: 'Energy Efficiency',
      description: 'LED lighting throughout, smart room energy systems',
      impact: '40% less energy consumption than industry average'
    },
    {
      icon: '💧',
      title: 'Water Conservation',
      description: 'Low-flow fixtures, rainwater harvesting system',
      impact: 'Saving 1.2 million gallons annually'
    },
    {
      icon: '🌿',
      title: 'Local Sourcing',
      description: '80% of produce sourced within 100-mile radius',
      impact: 'Supporting 50+ local farmers and producers'
    }
  ];

  const certifications = [
    {
      name: 'Green Key Certification',
      level: '5 Keys',
      description: 'Highest level of environmental certification',
      year: '2023'
    },
    {
      name: 'LEED Gold Certified',
      level: 'Gold',
      description: 'Leadership in Energy and Environmental Design',
      year: '2022'
    },
    {
      name: 'Travelife Partner',
      level: 'Gold',
      description: 'Sustainable tourism certification',
      year: '2023'
    }
  ];

  const stats = [
    { label: 'Carbon Neutral', value: '100%', description: 'Offset through verified projects' },
    { label: 'Renewable Energy', value: '75%', description: 'From solar and wind sources' },
    { label: 'Waste Diverted', value: '85%', description: 'From landfill through recycling' },
    { label: 'Water Saved', value: '1.2M', description: 'Gallons per year' }
  ];

  return (
    <section className="sustainability" id="sustainability">
      <div className="container">
        <h2 className="section-title">Sustainability</h2>
        <p className="section-subtitle">Committed to environmental responsibility</p>
        
        <div className="sustainability-tabs">
          <button 
            className={`tab-btn ${activeTab === 'initiatives' ? 'active' : ''}`}
            onClick={() => setActiveTab('initiatives')}
          >
            Our Initiatives
          </button>
          <button 
            className={`tab-btn ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            Certifications
          </button>
          <button 
            className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
            onClick={() => setActiveTab('report')}
          >
            Impact Report
          </button>
        </div>
        
        {activeTab === 'initiatives' && (
          <div className="initiatives-section">
            <div className="initiatives-grid">
              {initiatives.map((initiative, index) => (
                <div key={index} className="initiative-card">
                  <div className="initiative-icon">{initiative.icon}</div>
                  <h3>{initiative.title}</h3>
                  <p>{initiative.description}</p>
                  <div className="initiative-impact">
                    <span className="impact-badge">Impact</span>
                    <span>{initiative.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'certifications' && (
          <div className="certifications-section">
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-card">
                  <div className="cert-header">
                    <h3>{cert.name}</h3>
                    <div className="cert-level">{cert.level}</div>
                  </div>
                  <p>{cert.description}</p>
                  <div className="cert-footer">
                    <span className="cert-year">Certified {cert.year}</span>
                    <button className="view-cert">View Certificate</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'report' && (
          <div className="report-section">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-description">{stat.description}</div>
                </div>
              ))}
            </div>
            
            <div className="impact-visualization">
              <h3>Our Progress</h3>
              <div className="progress-bars">
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Carbon Reduction</span>
                    <span>65%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Energy Efficiency</span>
                    <span>82%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '82%' }}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Community Investment</span>
                    <span>$250K</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="sustainability-cta">
          <div className="cta-content">
            <h3>Join Our Green Journey</h3>
            <p>Opt for our Green Stay program and contribute to our sustainability efforts</p>
          </div>
          <div className="cta-actions">
            <button className="btn-primary">
              🌱 Book Green Stay
            </button>
            <button className="btn-outline">
              📄 Download Sustainability Report
            </button>
          </div>
        </div>
        
        <div className="guest-participation">
          <h3>How You Can Participate</h3>
          <div className="participation-options">
            <div className="option">
              <div className="option-icon">🔄</div>
              <h4>Towel Reuse Program</h4>
              <p>Reuse towels to save water and energy</p>
            </div>
            <div className="option">
              <div className="option-icon">🚫</div>
              <h4>Opt-out of Daily Cleaning</h4>
              <p>Save resources by requesting cleaning every other day</p>
            </div>
            <div className="option">
              <div className="option-icon">🚲</div>
              <h4>Bike Sharing</h4>
              <p>Use our complimentary bikes for local travel</p>
            </div>
            <div className="option">
              <div className="option-icon">🎯</div>
              <h4>Carbon Offset</h4>
              <p>Add $5 to offset your stay's carbon footprint</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;