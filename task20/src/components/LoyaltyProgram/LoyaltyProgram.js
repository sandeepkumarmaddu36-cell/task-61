import React, { useState } from 'react';
import './LoyaltyProgram.css';

const LoyaltyProgram = () => {
  const [points, setPoints] = useState(1250);
  const [tier, setTier] = useState('Gold');
  const [showRewards, setShowRewards] = useState(false);

  const tiers = [
    {
      name: 'Silver',
      minPoints: 0,
      maxPoints: 999,
      color: '#95a5a6',
      benefits: ['Priority Check-in', 'Welcome Drink', 'Late Check-out (1 PM)']
    },
    {
      name: 'Gold',
      minPoints: 1000,
      maxPoints: 2499,
      color: '#f1c40f',
      benefits: ['All Silver Benefits', 'Room Upgrade', 'Free Breakfast', 'Welcome Gift']
    },
    {
      name: 'Platinum',
      minPoints: 2500,
      maxPoints: 4999,
      color: '#3498db',
      benefits: ['All Gold Benefits', 'Suite Upgrade', 'Airport Transfer', 'Spa Credit']
    },
    {
      name: 'Diamond',
      minPoints: 5000,
      maxPoints: Infinity,
      color: '#e74c3c',
      benefits: ['All Platinum Benefits', 'Butler Service', 'Private Check-in', 'VIP Events']
    }
  ];

  const rewards = [
    { name: 'Free Night Stay', points: 1500, category: 'Accommodation' },
    { name: 'Spa Treatment', points: 800, category: 'Wellness' },
    { name: 'Dinner for Two', points: 600, category: 'Dining' },
    { name: 'Airport Transfer', points: 400, category: 'Transport' },
    { name: 'Room Upgrade', points: 300, category: 'Accommodation' },
    { name: 'Breakfast Buffet', points: 200, category: 'Dining' }
  ];

  const progress = ((points - tiers[1].minPoints) / (tiers[2].minPoints - tiers[1].minPoints)) * 100;

  const currentTier = tiers.find(t => points >= t.minPoints && points <= t.maxPoints) || tiers[0];
  const nextTier = tiers[tiers.indexOf(currentTier) + 1];

  const redeemReward = (rewardPoints) => {
    if (points >= rewardPoints) {
      setPoints(prev => prev - rewardPoints);
      alert(`Successfully redeemed reward! ${points - rewardPoints} points remaining.`);
    } else {
      alert(`You need ${rewardPoints - points} more points to redeem this reward.`);
    }
  };

  return (
    <section className="loyalty-program">
      <div className="container">
        <h2 className="section-title">Loyalty Program</h2>
        <p className="section-subtitle">Earn rewards with every stay</p>
        
        <div className="loyalty-dashboard">
          <div className="points-card">
            <div className="points-header">
              <h3>Your Points</h3>
              <div className="points-badge" style={{ backgroundColor: currentTier.color }}>
                {currentTier.name}
              </div>
            </div>
            <div className="points-display">
              <span className="points-number">{points.toLocaleString()}</span>
              <span className="points-label">POINTS</span>
            </div>
            <div className="points-progress">
              <div className="progress-text">
                <span>Next Tier: {nextTier?.name || 'Maximum'}</span>
                <span>{points}/{nextTier?.minPoints || '∞'}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${nextTier ? Math.min(progress, 100) : 100}%`,
                    backgroundColor: currentTier.color
                  }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="tiers-section">
            <h3>Membership Tiers</h3>
            <div className="tiers-grid">
              {tiers.map((tierItem, index) => (
                <div 
                  key={tierItem.name}
                  className={`tier-card ${tierItem.name === currentTier.name ? 'active' : ''}`}
                  style={{ borderColor: tierItem.color }}
                >
                  <div 
                    className="tier-header"
                    style={{ backgroundColor: tierItem.color }}
                  >
                    <h4>{tierItem.name}</h4>
                    <div className="tier-range">
                      {tierItem.minPoints} - {tierItem.maxPoints === Infinity ? '∞' : tierItem.maxPoints} pts
                    </div>
                  </div>
                  <div className="tier-benefits">
                    <ul>
                      {tierItem.benefits.map((benefit, idx) => (
                        <li key={idx}>✓ {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="rewards-section">
          <div className="rewards-header">
            <h3>Reward Catalog</h3>
            <button 
              className="btn-primary"
              onClick={() => setShowRewards(!showRewards)}
            >
              {showRewards ? 'Hide Rewards' : 'Browse Rewards'}
            </button>
          </div>
          
          {showRewards && (
            <div className="rewards-grid">
              {rewards.map((reward, index) => (
                <div key={index} className="reward-card">
                  <div className="reward-category">{reward.category}</div>
                  <h4>{reward.name}</h4>
                  <div className="reward-cost">
                    <span className="cost-points">{reward.points} points</span>
                  </div>
                  <button 
                    className={`redeem-btn ${points >= reward.points ? 'available' : 'unavailable'}`}
                    onClick={() => redeemReward(reward.points)}
                  >
                    {points >= reward.points ? 'Redeem Now' : 'Need More Points'}
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="ways-to-earn">
            <h4>Ways to Earn Points</h4>
            <div className="earning-options">
              <div className="earning-option">
                <div className="earning-icon">🏨</div>
                <div>
                  <strong>Hotel Stays</strong>
                  <p>50 points per night</p>
                </div>
              </div>
              <div className="earning-option">
                <div className="earning-icon">🍽️</div>
                <div>
                  <strong>Dining</strong>
                  <p>10 points per $1 spent</p>
                </div>
              </div>
              <div className="earning-option">
                <div className="earning-icon">💆</div>
                <div>
                  <strong>Spa Services</strong>
                  <p>15 points per $1 spent</p>
                </div>
              </div>
              <div className="earning-option">
                <div className="earning-icon">🎉</div>
                <div>
                  <strong>Special Offers</strong>
                  <p>Bonus points promotions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="program-cta">
          <div className="cta-content">
            <h3>Not a member yet?</h3>
            <p>Join our loyalty program today and start earning rewards immediately</p>
          </div>
          <div className="cta-actions">
            <button className="btn-primary">Sign Up Free</button>
            <button className="btn-outline">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoyaltyProgram;