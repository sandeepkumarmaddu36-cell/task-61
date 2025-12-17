import React, { useState } from 'react';
import './WellnessRetreat.css';

const WellnessRetreat = () => {
  const [activeProgram, setActiveProgram] = useState('detox');
  const [bookingModal, setBookingModal] = useState(null);

  const wellnessPrograms = [
    {
      id: 'detox',
      name: 'Detox & Cleanse',
      duration: '7 days',
      focus: 'Liver health, digestion, energy',
      icon: '🌿',
      color: '#2ecc71',
      highlights: [
        'Daily green juices',
        'Colon hydrotherapy',
        'Infrared sauna sessions',
        'Meditation workshops'
      ]
    },
    {
      id: 'stress',
      name: 'Stress Relief',
      duration: '5 days',
      focus: 'Anxiety reduction, sleep quality',
      icon: '😌',
      color: '#3498db',
      highlights: [
        'Daily yoga & meditation',
        'Sound therapy sessions',
        'Sleep optimization',
        'Mindfulness training'
      ]
    },
    {
      id: 'weight',
      name: 'Weight Management',
      duration: '14 days',
      focus: 'Metabolism, nutrition, fitness',
      icon: '⚖️',
      color: '#e74c3c',
      highlights: [
        'Personalized meal plans',
        'Daily fitness coaching',
        'Nutrition workshops',
        'Body composition analysis'
      ]
    },
    {
      id: 'antiaging',
      name: 'Anti-Aging',
      duration: '10 days',
      focus: 'Longevity, skin health, vitality',
      icon: '✨',
      color: '#9b59b6',
      highlights: [
        'Stem cell therapy',
        'IV vitamin drips',
        'Cryotherapy sessions',
        'Skin rejuvenation'
      ]
    }
  ];

  const dailySchedule = {
    detox: [
      { time: '6:00 AM', activity: 'Sunrise meditation', duration: '30 min' },
      { time: '7:00 AM', activity: 'Detox yoga flow', duration: '60 min' },
      { time: '9:00 AM', activity: 'Green juice & nutrition talk', duration: '45 min' },
      { time: '11:00 AM', activity: 'Colon hydrotherapy', duration: '60 min' },
      { time: '2:00 PM', activity: 'Infrared sauna', duration: '30 min' },
      { time: '4:00 PM', activity: 'Juice cleanse workshop', duration: '60 min' },
      { time: '7:00 PM', activity: 'Evening meditation', duration: '30 min' }
    ],
    stress: [
      { time: '7:00 AM', activity: 'Gentle yoga', duration: '45 min' },
      { time: '9:00 AM', activity: 'Mindfulness breakfast', duration: '60 min' },
      { time: '11:00 AM', activity: 'Sound bath therapy', duration: '60 min' },
      { time: '2:00 PM', activity: 'Sleep optimization workshop', duration: '90 min' },
      { time: '4:00 PM', activity: 'Forest bathing', duration: '60 min' },
      { time: '7:00 PM', activity: 'Guided meditation', duration: '45 min' }
    ]
  };

  const wellnessExperts = [
    {
      name: 'Dr. Maya Sharma',
      specialty: 'Ayurvedic Medicine',
      qualification: 'MD, Ayurveda Specialist',
      experience: '15 years',
      image: '👩‍⚕️'
    },
    {
      name: 'Master Chen Li',
      specialty: 'Qi Gong & Meditation',
      qualification: 'Zen Master, 30 years practice',
      experience: '25 years teaching',
      image: '🧘‍♂️'
    },
    {
      name: 'Sophia Rodriguez',
      specialty: 'Nutrition & Detox',
      qualification: 'PhD Nutritional Science',
      experience: '12 years',
      image: '🥗'
    },
    {
      name: 'Dr. Kenji Tanaka',
      specialty: 'Anti-Aging Therapy',
      qualification: 'MD, Regenerative Medicine',
      experience: '18 years',
      image: '🔬'
    }
  ];

  const currentProgram = wellnessPrograms.find(p => p.id === activeProgram);

  return (
    <section className="wellness-retreat" id="wellness-retreat">
      <div className="container">
        <div className="wellness-header">
          <h2 className="section-title">Wellness Retreat</h2>
          <p className="section-subtitle">Transformative health and wellness experiences</p>
          <div className="wellness-badge">
            <span className="badge-icon">🕉️</span>
            <span>Holistic Healing Center</span>
          </div>
        </div>

        <div className="wellness-intro">
          <p>Our wellness retreat combines ancient healing practices with modern science to create transformative experiences. Each program is customized to your needs and guided by expert practitioners.</p>
        </div>

        <div className="programs-section">
          <div className="programs-header">
            <h3>Wellness Programs</h3>
            <p>Choose from our specialized wellness journeys</p>
          </div>
          
          <div className="program-tabs">
            {wellnessPrograms.map(program => (
              <button
                key={program.id}
                className={`program-tab ${activeProgram === program.id ? 'active' : ''}`}
                onClick={() => setActiveProgram(program.id)}
                style={{ 
                  borderColor: program.color,
                  backgroundColor: activeProgram === program.id ? program.color + '20' : 'transparent'
                }}
              >
                <span className="tab-icon">{program.icon}</span>
                <span className="tab-name">{program.name}</span>
              </button>
            ))}
          </div>

          <div className="program-details">
            <div className="program-overview">
              <div className="overview-header">
                <div className="program-icon" style={{ color: currentProgram.color }}>
                  {currentProgram.icon}
                </div>
                <div>
                  <h3>{currentProgram.name}</h3>
                  <div className="program-meta">
                    <span className="duration">📅 {currentProgram.duration}</span>
                    <span className="focus">🎯 {currentProgram.focus}</span>
                  </div>
                </div>
              </div>
              
              <div className="program-highlights">
                <h4>Program Highlights</h4>
                <div className="highlights-grid">
                  {currentProgram.highlights.map((highlight, index) => (
                    <div key={index} className="highlight-item">
                      <div className="highlight-check">✓</div>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="program-benefits">
                <h4>Expected Benefits</h4>
                <div className="benefits-list">
                  <div className="benefit">
                    <div className="benefit-icon">⚡</div>
                    <div>
                      <h5>Increased Energy</h5>
                      <p>Boost vitality and reduce fatigue</p>
                    </div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">😊</div>
                    <div>
                      <h5>Mental Clarity</h5>
                      <p>Improved focus and concentration</p>
                    </div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">💪</div>
                    <div>
                      <h5>Physical Wellness</h5>
                      <p>Enhanced strength and flexibility</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="program-schedule">
              <h4>Daily Schedule</h4>
              <div className="schedule-timeline">
                {dailySchedule[activeProgram]?.map((item, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-time">{item.time}</div>
                    <div className="timeline-content">
                      <h5>{item.activity}</h5>
                      <p>{item.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="wellness-experts">
          <h3>Meet Our Wellness Experts</h3>
          <div className="experts-grid">
            {wellnessExperts.map((expert, index) => (
              <div key={index} className="expert-card">
                <div className="expert-image">{expert.image}</div>
                <div className="expert-info">
                  <h4>{expert.name}</h4>
                  <div className="expert-specialty">{expert.specialty}</div>
                  <div className="expert-qualification">{expert.qualification}</div>
                  <div className="expert-experience">📅 {expert.experience}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wellness-facilities">
          <h3>Wellness Facilities</h3>
          <div className="facilities-grid">
            <div className="facility">
              <div className="facility-icon">🧖</div>
              <h4>Infrared Sauna</h4>
              <p>Detoxification and relaxation</p>
            </div>
            <div className="facility">
              <div className="facility-icon">💎</div>
              <h4>Crystal Healing Room</h4>
              <p>Energy balancing and meditation</p>
            </div>
            <div className="facility">
              <div className="facility-icon">🌊</div>
              <h4>Floatation Tank</h4>
              <p>Sensory deprivation therapy</p>
            </div>
            <div className="facility">
              <div className="facility-icon">🧊</div>
              <h4>Cryotherapy Chamber</h4>
              <p>Anti-inflammatory treatment</p>
            </div>
          </div>
        </div>

        <div className="booking-options">
          <h3>Book Your Wellness Journey</h3>
          <div className="options-grid">
            <div className="option-card">
              <div className="option-header">
                <h4>Basic Retreat</h4>
                <div className="option-price">$2,499</div>
              </div>
              <div className="option-includes">
                <ul>
                  <li>7-night accommodation</li>
                  <li>Daily wellness activities</li>
                  <li>Nutritional meals</li>
                  <li>Initial health assessment</li>
                </ul>
              </div>
              <button 
                className="btn-primary"
                onClick={() => setBookingModal('basic')}
              >
                Book Now
              </button>
            </div>
            <div className="option-card featured">
              <div className="option-badge">Most Popular</div>
              <div className="option-header">
                <h4>Premium Retreat</h4>
                <div className="option-price">$4,999</div>
              </div>
              <div className="option-includes">
                <ul>
                  <li>All Basic features</li>
                  <li>Private wellness coach</li>
                  <li>Specialized treatments</li>
                  <li>Post-retreat follow-up</li>
                  <li>Spa treatments included</li>
                </ul>
              </div>
              <button 
                className="btn-primary"
                onClick={() => setBookingModal('premium')}
              >
                Book Now
              </button>
            </div>
            <div className="option-card">
              <div className="option-header">
                <h4>Luxury Retreat</h4>
                <div className="option-price">$8,999</div>
              </div>
              <div className="option-includes">
                <ul>
                  <li>All Premium features</li>
                  <li>Private villa accommodation</li>
                  <li>Personal chef & nutritionist</li>
                  <li>Advanced medical testing</li>
                  <li>Lifetime membership</li>
                </ul>
              </div>
              <button 
                className="btn-primary"
                onClick={() => setBookingModal('luxury')}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {bookingModal && (
          <div className="booking-modal-overlay">
            <div className="booking-modal">
              <div className="modal-header">
                <h3>Book {bookingModal.charAt(0).toUpperCase() + bookingModal.slice(1)} Retreat</h3>
                <button className="close-btn" onClick={() => setBookingModal(null)}>×</button>
              </div>
              <div className="modal-content">
                <form className="booking-form">
                  <div className="form-group">
                    <label>Select Program</label>
                    <select defaultValue={activeProgram}>
                      {wellnessPrograms.map(program => (
                        <option key={program.id} value={program.id}>
                          {program.name} - {program.duration}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start Date</label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>Duration</label>
                      <select>
                        <option>5 days</option>
                        <option>7 days</option>
                        <option>10 days</option>
                        <option>14 days</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Special Requirements</label>
                    <textarea 
                      placeholder="Dietary restrictions, health conditions, goals..."
                      rows="3"
                    />
                  </div>
                  <button type="submit" className="btn-primary">
                    Submit Booking Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WellnessRetreat;