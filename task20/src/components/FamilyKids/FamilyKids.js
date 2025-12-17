import React, { useState } from 'react';
import './FamilyKids.css';

const FamilyKids = () => {
  const [activeAgeGroup, setActiveAgeGroup] = useState('all');

  const familyAmenities = [
    {
      category: 'Accommodation',
      features: [
        { icon: '👨‍👩‍👧‍👦', name: 'Family Suites', description: 'Connecting rooms and larger suites' },
        { icon: '🛏️', name: 'Extra Beds', description: 'Cribs, rollaway beds available' },
        { icon: '🧸', name: 'Child Safety', description: 'Outlet covers, corner guards' },
        { icon: '🍼', name: 'Baby Equipment', description: 'High chairs, bottle warmers' }
      ]
    },
    {
      category: 'Activities',
      features: [
        { icon: '🎨', name: "Kids' Club", description: 'Supervised activities 9AM-5PM' },
        { icon: '🏊', name: 'Children Pool', description: 'Shallow pool with water features' },
        { icon: '🎮', name: 'Game Room', description: 'Video games, board games' },
        { icon: '🎬', name: 'Movie Nights', description: 'Family films by the pool' }
      ]
    },
    {
      category: 'Dining',
      features: [
        { icon: '🍕', name: "Kids' Menu", description: 'Special menu for children' },
        { icon: '🕔', name: 'Early Dining', description: '5-6PM family dinner hours' },
        { icon: '🍪', name: 'Cookie Decorating', description: 'Daily baking activities' },
        { icon: '🥛', name: 'Milk & Cookies', description: 'Complimentary bedtime treat' }
      ]
    },
    {
      category: 'Services',
      features: [
        { icon: '👶', name: 'Babysitting', description: 'Certified caregivers available' },
        { icon: '👕', name: 'Family Laundry', description: 'Special family rates' },
        { icon: '🚼', name: 'Diaper Service', description: 'Emergency supplies available' },
        { icon: '📅', name: 'Activity Schedule', description: 'Daily planned activities' }
      ]
    }
  ];

  const ageGroups = {
    all: [
      { age: '0-2', title: 'Infants', activities: ['Baby massage classes', 'Safe play area', 'Nap room'] },
      { age: '3-5', title: 'Toddlers', activities: ['Story time', 'Arts & crafts', 'Music circle'] },
      { age: '6-12', title: 'Children', activities: ['Scavenger hunts', 'Sports activities', 'Science experiments'] },
      { age: '13-17', title: 'Teens', activities: ['Video game tournaments', 'Pool parties', 'Movie nights'] }
    ],
    '0-2': [
      { activity: 'Baby Massage Classes', time: '10:00 AM', duration: '30 mins' },
      { activity: 'Safe Play Area', time: 'All Day', duration: 'Open' },
      { activity: 'Parent & Baby Yoga', time: '3:00 PM', duration: '45 mins' }
    ],
    '3-5': [
      { activity: 'Story Time', time: '11:00 AM', duration: '45 mins' },
      { activity: 'Arts & Crafts', time: '2:00 PM', duration: '1 hour' },
      { activity: 'Music Circle', time: '4:00 PM', duration: '45 mins' }
    ],
    '6-12': [
      { activity: 'Scavenger Hunt', time: '10:30 AM', duration: '1.5 hours' },
      { activity: 'Sports Tournament', time: '1:00 PM', duration: '2 hours' },
      { activity: 'Science Experiments', time: '3:30 PM', duration: '1 hour' }
    ],
    '13-17': [
      { activity: 'Video Game Tournament', time: '2:00 PM', duration: '2 hours' },
      { activity: 'Teen Pool Party', time: '4:00 PM', duration: '2 hours' },
      { activity: 'Movie Night', time: '7:00 PM', duration: '2 hours' }
    ]
  };

  const packages = [
    {
      name: 'Family Fun Package',
      price: '$499',
      includes: [
        'Family suite for 2 nights',
        'Breakfast for entire family',
        'Kids club access',
        'Poolside cabana for one day',
        'Family photo session'
      ],
      bestFor: 'Weekend getaway'
    },
    {
      name: 'Ultimate Family Vacation',
      price: '$1,299',
      includes: [
        'Presidential suite for 4 nights',
        'All meals included',
        'Daily kids activities',
        'One day theme park tickets',
        'Family spa treatment'
      ],
      bestFor: 'Extended family vacation'
    }
  ];

  return (
    <section className="family-kids" id="family">
      <div className="container">
        <div className="family-header">
          <div>
            <h2 className="section-title">Family & Kids</h2>
            <p className="section-subtitle">Creating unforgettable family memories</p>
          </div>
          <div className="family-badge">
            <span className="badge-icon">👪</span>
            <span>Family Friendly</span>
          </div>
        </div>

        <div className="family-intro">
          <p>We believe family vacations should be stress-free and full of joy. That's why we've created special amenities, activities, and services just for families traveling with children of all ages.</p>
        </div>

        <div className="amenities-grid">
          {familyAmenities.map((category, index) => (
            <div key={index} className="amenity-category">
              <h3>{category.category}</h3>
              <div className="category-features">
                {category.features.map((feature, idx) => (
                  <div key={idx} className="feature-card">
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

        <div className="activities-section">
          <h3>Age-Appropriate Activities</h3>
          <div className="age-filter">
            <button 
              className={`age-btn ${activeAgeGroup === 'all' ? 'active' : ''}`}
              onClick={() => setActiveAgeGroup('all')}
            >
              All Ages
            </button>
            <button 
              className={`age-btn ${activeAgeGroup === '0-2' ? 'active' : ''}`}
              onClick={() => setActiveAgeGroup('0-2')}
            >
              0-2 Years
            </button>
            <button 
              className={`age-btn ${activeAgeGroup === '3-5' ? 'active' : ''}`}
              onClick={() => setActiveAgeGroup('3-5')}
            >
              3-5 Years
            </button>
            <button 
              className={`age-btn ${activeAgeGroup === '6-12' ? 'active' : ''}`}
              onClick={() => setActiveAgeGroup('6-12')}
            >
              6-12 Years
            </button>
            <button 
              className={`age-btn ${activeAgeGroup === '13-17' ? 'active' : ''}`}
              onClick={() => setActiveAgeGroup('13-17')}
            >
              13-17 Years
            </button>
          </div>

          <div className="activities-content">
            {activeAgeGroup === 'all' ? (
              <div className="age-groups-grid">
                {ageGroups.all.map((group, index) => (
                  <div key={index} className="age-group-card">
                    <div className="age-group-header">
                      <h4>{group.title}</h4>
                      <span className="age-range">{group.age}</span>
                    </div>
                    <div className="age-activities">
                      {group.activities.map((activity, idx) => (
                        <div key={idx} className="activity-item">
                          <span className="activity-dot">•</span>
                          <span>{activity}</span>
                        </div>
                      ))}
                    </div>
                    <button 
                      className="view-more-btn"
                      onClick={() => setActiveAgeGroup(group.age)}
                    >
                      View Schedule →
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="detailed-schedule">
                <h4>Daily Schedule for {activeAgeGroup} Year Olds</h4>
                <div className="schedule-table">
                  {ageGroups[activeAgeGroup].map((item, index) => (
                    <div key={index} className="schedule-item">
                      <div className="schedule-time">
                        <strong>{item.time}</strong>
                        <span>{item.duration}</span>
                      </div>
                      <div className="schedule-activity">
                        <h5>{item.activity}</h5>
                        <p>Supervised by certified staff</p>
                      </div>
                      <button className="register-btn">Register</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="family-packages">
          <h3>Family Packages</h3>
          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <div key={index} className="package-card">
                <div className="package-badge">Family Favorite</div>
                <div className="package-header">
                  <h4>{pkg.name}</h4>
                  <div className="package-price">{pkg.price}</div>
                </div>
                <div className="package-best">
                  <span>Best for: </span>
                  <strong>{pkg.bestFor}</strong>
                </div>
                <div className="package-includes">
                  <h5>Package Includes:</h5>
                  <ul>
                    {pkg.includes.map((item, idx) => (
                      <li key={idx}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
                <button className="btn-primary">Book This Package</button>
              </div>
            ))}
          </div>
        </div>

        <div className="safety-section">
          <div className="safety-header">
            <h3>👶 Child Safety First</h3>
            <div className="safety-badge">Certified Safe</div>
          </div>
          <div className="safety-features">
            <div className="safety-feature">
              <div className="safety-icon">🚸</div>
              <div>
                <h4>24/7 Supervision</h4>
                <p>Certified staff with background checks</p>
              </div>
            </div>
            <div className="safety-feature">
              <div className="safety-icon">🧼</div>
              <div>
                <h4>Hygiene Standards</h4>
                <p>Enhanced cleaning in kids areas</p>
              </div>
            </div>
            <div className="safety-feature">
              <div className="safety-icon">📱</div>
              <div>
                <h4>Parent Communication</h4>
                <p>Text updates about your child</p>
              </div>
            </div>
            <div className="safety-feature">
              <div className="safety-icon">🏥</div>
              <div>
                <h4>First Aid Certified</h4>
                <p>All staff trained in pediatric first aid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyKids;