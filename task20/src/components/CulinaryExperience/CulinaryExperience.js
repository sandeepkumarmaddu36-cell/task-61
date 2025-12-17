import React, { useState } from 'react';
import './CulinaryExperience.css';

const CulinaryExperience = () => {
  const [activeTab, setActiveTab] = useState('restaurants');
  const [selectedChef, setSelectedChef] = useState(null);
  const [selectedWine, setSelectedWine] = useState(null);

  const restaurants = [
    {
      id: 1,
      name: 'La Belle Vue',
      cuisine: 'French Fine Dining',
      chef: 'Chef Pierre Dubois',
      rating: '⭐ 4.8',
      price: '$$$$',
      features: ['Michelin Star', 'Wine Pairing', 'Chef\'s Table'],
      image: '🍽️'
    },
    {
      id: 2,
      name: 'Sakura Terrace',
      cuisine: 'Japanese & Sushi',
      chef: 'Chef Kenji Yamamoto',
      rating: '⭐ 4.7',
      price: '$$$',
      features: ['Omakase', 'Sake Bar', 'Tea Ceremony'],
      image: '🍣'
    },
    {
      id: 3,
      name: 'Mediterranean Breeze',
      cuisine: 'Mediterranean',
      chef: 'Chef Sofia Rossi',
      rating: '⭐ 4.6',
      price: '$$$',
      features: ['Organic Ingredients', 'Olive Oil Tasting', 'Live Music'],
      image: '🥗'
    },
    {
      id: 4,
      name: 'The Grill Room',
      cuisine: 'Steakhouse',
      chef: 'Chef Michael Stone',
      rating: '⭐ 4.5',
      price: '$$$',
      features: ['Dry-Aged Beef', 'Whiskey Selection', 'Open Kitchen'],
      image: '🥩'
    }
  ];

  const culinaryEvents = [
    {
      id: 1,
      title: 'Chef\'s Table Experience',
      date: 'Every Friday',
      time: '7:00 PM',
      price: '$150 per person',
      description: 'Interactive dining with our executive chef',
      availability: 'Limited seats'
    },
    {
      id: 2,
      title: 'Wine & Cheese Pairing',
      date: 'Every Saturday',
      time: '4:00 PM',
      price: '$75 per person',
      description: 'Curated selection of international wines and cheeses',
      availability: 'Available'
    },
    {
      id: 3,
      title: 'Sushi Masterclass',
      date: 'Every Wednesday',
      time: '2:00 PM',
      price: '$120 per person',
      description: 'Learn sushi techniques from master chefs',
      availability: 'Limited seats'
    },
    {
      id: 4,
      title: 'Farm to Table Brunch',
      date: 'Every Sunday',
      time: '11:00 AM',
      price: '$65 per person',
      description: 'Fresh ingredients from local farms',
      availability: 'Available'
    }
  ];

  const chefs = [
    {
      id: 1,
      name: 'Pierre Dubois',
      specialty: 'French Cuisine',
      experience: '25 years',
      awards: '3 Michelin Stars',
      signature: 'Truffle Risotto',
      image: '👨‍🍳'
    },
    {
      id: 2,
      name: 'Kenji Yamamoto',
      specialty: 'Japanese Kaiseki',
      experience: '20 years',
      awards: 'Best Sushi Chef 2023',
      signature: 'Omakase Tasting Menu',
      image: '🍣'
    },
    {
      id: 3,
      name: 'Sofia Rossi',
      specialty: 'Mediterranean',
      experience: '15 years',
      awards: 'Organic Chef Award',
      signature: 'Seafood Paella',
      image: '🥗'
    },
    {
      id: 4,
      name: 'Michael Stone',
      specialty: 'Grill Master',
      experience: '18 years',
      awards: 'Best Steakhouse Chef',
      signature: 'Dry-Aged Ribeye',
      image: '🔥'
    }
  ];

  const wineSelection = [
    {
      id: 1,
      name: 'Château Margaux 2015',
      type: 'Red Wine',
      region: 'Bordeaux, France',
      pairing: 'Beef, Lamb, Aged Cheese',
      price: '$450',
      rating: '🍷🍷🍷🍷🍷'
    },
    {
      id: 2,
      name: 'Dom Pérignon 2012',
      type: 'Champagne',
      region: 'Champagne, France',
      pairing: 'Seafood, Caviar, Celebrations',
      price: '$250',
      rating: '🍾🍾🍾🍾🍾'
    },
    {
      id: 3,
      name: 'Sassicaia 2018',
      type: 'Red Wine',
      region: 'Tuscany, Italy',
      pairing: 'Pasta, Game, Hard Cheese',
      price: '$300',
      rating: '🍷🍷🍷🍷'
    },
    {
      id: 4,
      name: 'Cloudy Bay Sauvignon Blanc',
      type: 'White Wine',
      region: 'Marlborough, New Zealand',
      pairing: 'Seafood, Salads, Goat Cheese',
      price: '$85',
      rating: '🥂🥂🥂🥂'
    }
  ];

  return (
    <section className="culinary-experience" id="culinary">
      <div className="container">
        <div className="culinary-header">
          <div>
            <h2 className="section-title">Culinary Excellence</h2>
            <p className="section-subtitle">Award-winning dining experiences</p>
          </div>
          <div className="culinary-badge">
            <span className="badge-icon">🏆</span>
            <div>
              <h3>Michelin Starred</h3>
              <p>Since 2018</p>
            </div>
          </div>
        </div>

        <div className="culinary-tabs">
          <button 
            className={`culinary-tab ${activeTab === 'restaurants' ? 'active' : ''}`}
            onClick={() => setActiveTab('restaurants')}
          >
            Restaurants
          </button>
          <button 
            className={`culinary-tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Culinary Events
          </button>
          <button 
            className={`culinary-tab ${activeTab === 'chefs' ? 'active' : ''}`}
            onClick={() => setActiveTab('chefs')}
          >
            Master Chefs
          </button>
          <button 
            className={`culinary-tab ${activeTab === 'wine' ? 'active' : ''}`}
            onClick={() => setActiveTab('wine')}
          >
            Wine Cellar
          </button>
        </div>

        {activeTab === 'restaurants' && (
          <div className="restaurants-section">
            <div className="restaurants-grid">
              {restaurants.map(restaurant => (
                <div key={restaurant.id} className="restaurant-card">
                  <div className="restaurant-header">
                    <div className="restaurant-image">{restaurant.image}</div>
                    <div className="restaurant-info">
                      <h3>{restaurant.name}</h3>
                      <div className="restaurant-cuisine">{restaurant.cuisine}</div>
                      <div className="restaurant-chef">👨‍🍳 {restaurant.chef}</div>
                    </div>
                  </div>
                  <div className="restaurant-details">
                    <div className="restaurant-meta">
                      <span className="rating">{restaurant.rating}</span>
                      <span className="price">{restaurant.price}</span>
                    </div>
                    <div className="restaurant-features">
                      {restaurant.features.map((feature, index) => (
                        <span key={index} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                  </div>
                  <div className="restaurant-actions">
                    <button className="btn-primary">View Menu</button>
                    <button className="btn-outline">Make Reservation</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="events-section">
            <div className="events-header">
              <h3>Exclusive Culinary Events</h3>
              <p>Join our unique dining experiences hosted by master chefs</p>
            </div>
            <div className="events-grid">
              {culinaryEvents.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-header">
                    <h4>{event.title}</h4>
                    <div className={`event-availability ${event.availability === 'Available' ? 'available' : 'limited'}`}>
                      {event.availability}
                    </div>
                  </div>
                  <div className="event-details">
                    <div className="event-time">
                      <span className="date">📅 {event.date}</span>
                      <span className="time">🕐 {event.time}</span>
                    </div>
                    <p className="event-description">{event.description}</p>
                    <div className="event-price">{event.price}</div>
                  </div>
                  <div className="event-actions">
                    <button className="btn-primary">Book Experience</button>
                    <button className="btn-outline">Learn More</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'chefs' && (
          <div className="chefs-section">
            <div className="chefs-grid">
              {chefs.map(chef => (
                <div 
                  key={chef.id} 
                  className="chef-card"
                  onClick={() => setSelectedChef(chef)}
                >
                  <div className="chef-image">{chef.image}</div>
                  <div className="chef-info">
                    <h3>{chef.name}</h3>
                    <div className="chef-specialty">{chef.specialty}</div>
                    <div className="chef-details">
                      <span>📅 {chef.experience} experience</span>
                      <span>🏆 {chef.awards}</span>
                    </div>
                    <div className="chef-signature">
                      <strong>Signature Dish:</strong> {chef.signature}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedChef && (
              <div className="chef-modal-overlay">
                <div className="chef-modal">
                  <div className="modal-header">
                    <h3>Meet {selectedChef.name}</h3>
                    <button className="close-btn" onClick={() => setSelectedChef(null)}>×</button>
                  </div>
                  <div className="modal-content">
                    <div className="chef-modal-image">{selectedChef.image}</div>
                    <div className="chef-modal-details">
                      <div className="detail-item">
                        <strong>Specialty:</strong> {selectedChef.specialty}
                      </div>
                      <div className="detail-item">
                        <strong>Experience:</strong> {selectedChef.experience}
                      </div>
                      <div className="detail-item">
                        <strong>Awards:</strong> {selectedChef.awards}
                      </div>
                      <div className="detail-item">
                        <strong>Signature Dish:</strong> {selectedChef.signature}
                      </div>
                      <div className="chef-bio">
                        <h4>Chef's Philosophy</h4>
                        <p>"I believe in using the finest ingredients and traditional techniques to create memorable dining experiences that tell a story with every bite."</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'wine' && (
          <div className="wine-section">
            <div className="wine-header">
              <h3>🏆 Award-Winning Wine Cellar</h3>
              <p>Curated selection of international wines</p>
            </div>
            <div className="wine-grid">
              {wineSelection.map(wine => (
                <div 
                  key={wine.id} 
                  className="wine-card"
                  onClick={() => setSelectedWine(wine)}
                >
                  <div className="wine-header">
                    <h4>{wine.name}</h4>
                    <div className="wine-rating">{wine.rating}</div>
                  </div>
                  <div className="wine-details">
                    <div className="wine-type">{wine.type}</div>
                    <div className="wine-region">📍 {wine.region}</div>
                    <div className="wine-pairing">
                      <strong>Perfect with:</strong> {wine.pairing}
                    </div>
                  </div>
                  <div className="wine-footer">
                    <div className="wine-price">{wine.price}</div>
                    <button className="wine-btn">Order Bottle</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="wine-pairing-guide">
              <h4>🍷 Wine Pairing Guide</h4>
              <div className="pairing-grid">
                <div className="pairing-item">
                  <div className="pairing-icon">🥩</div>
                  <div>
                    <h5>Red Meat</h5>
                    <p>Full-bodied red wines like Cabernet Sauvignon</p>
                  </div>
                </div>
                <div className="pairing-item">
                  <div className="pairing-icon">🐟</div>
                  <div>
                    <h5>Seafood</h5>
                    <p>Crisp white wines like Sauvignon Blanc</p>
                  </div>
                </div>
                <div className="pairing-item">
                  <div className="pairing-icon">🧀</div>
                  <div>
                    <h5>Cheese</h5>
                    <p>Rich reds or dessert wines</p>
                  </div>
                </div>
                <div className="pairing-item">
                  <div className="pairing-icon">🍰</div>
                  <div>
                    <h5>Dessert</h5>
                    <p>Sweet wines like Sauternes or Port</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="culinary-highlights">
          <div className="highlight">
            <div className="highlight-icon">🍅</div>
            <div>
              <h4>Farm-to-Table</h4>
              <p>Locally sourced organic ingredients</p>
            </div>
          </div>
          <div className="highlight">
            <div className="highlight-icon">👨‍🍳</div>
            <div>
              <h4>Master Chefs</h4>
              <p>Internationally trained culinary experts</p>
            </div>
          </div>
          <div className="highlight">
            <div className="highlight-icon">🍷</div>
            <div>
              <h4>Wine Collection</h4>
              <p>500+ curated wine selections</p>
            </div>
          </div>
          <div className="highlight">
            <div className="highlight-icon">🌟</div>
            <div>
              <h4>Awards</h4>
              <p>Multiple Michelin stars</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulinaryExperience;