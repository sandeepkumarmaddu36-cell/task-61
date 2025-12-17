import React, { useState } from 'react';
import './DiningRestaurants.css';

const restaurants = [
  {
    id: 1,
    name: "La Belle Vue",
    cuisine: "French Fine Dining",
    description: "Michelin-starred restaurant with panoramic city views",
    hours: "6:00 PM - 11:00 PM",
    dressCode: "Formal Attire",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    signatureDishes: ["Truffle Risotto", "Duck Confit", "Crème Brûlée"],
    rating: 4.8
  },
  {
    id: 2,
    name: "Sakura Terrace",
    cuisine: "Japanese & Sushi",
    description: "Authentic Japanese cuisine with live sushi counter",
    hours: "12:00 PM - 11:00 PM",
    dressCode: "Smart Casual",
    image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    signatureDishes: ["Omakase Set", "Wagyu Beef", "Matcha Tiramisu"],
    rating: 4.6
  },
  {
    id: 3,
    name: "The Pool Bar & Grill",
    cuisine: "International",
    description: "Casual poolside dining with cocktails and light bites",
    hours: "10:00 AM - 10:00 PM",
    dressCode: "Resort Wear",
    image: "https://images.unsplash.com/photo-1572119865084-43c285814d63?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    signatureDishes: ["Seafood Platter", "Poolside Burgers", "Tropical Cocktails"],
    rating: 4.5
  }
];

const DiningRestaurants = () => {
  const [activeRestaurant, setActiveRestaurant] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="dining-restaurants" id="dining">
      <div className="container">
        <h2 className="section-title">Dining & Restaurants</h2>
        <p className="section-subtitle">Culinary experiences that delight the senses</p>
        
        <div className="restaurant-tabs">
          {restaurants.map((restaurant, index) => (
            <button
              key={restaurant.id}
              className={`tab-btn ${index === activeRestaurant ? 'active' : ''}`}
              onClick={() => {
                setActiveRestaurant(index);
                setShowMenu(false);
              }}
            >
              {restaurant.name}
            </button>
          ))}
        </div>
        
        <div className="restaurant-content">
          <div className="restaurant-info">
            <div className="restaurant-header">
              <h3>{restaurants[activeRestaurant].name}</h3>
              <div className="restaurant-meta">
                <span className="cuisine">{restaurants[activeRestaurant].cuisine}</span>
                <div className="rating">
                  {renderStars(restaurants[activeRestaurant].rating)}
                  <span className="rating-number">{restaurants[activeRestaurant].rating}</span>
                </div>
              </div>
            </div>
            
            <p className="restaurant-description">
              {restaurants[activeRestaurant].description}
            </p>
            
            <div className="restaurant-details">
              <div className="detail-item">
                <strong>Hours:</strong>
                <span>{restaurants[activeRestaurant].hours}</span>
              </div>
              <div className="detail-item">
                <strong>Dress Code:</strong>
                <span>{restaurants[activeRestaurant].dressCode}</span>
              </div>
            </div>
            
            <div className="signature-dishes">
              <h4>Signature Dishes</h4>
              <div className="dishes-grid">
                {restaurants[activeRestaurant].signatureDishes.map((dish, index) => (
                  <div key={index} className="dish-card">
                    <div className="dish-icon">🍽️</div>
                    <span className="dish-name">{dish}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="restaurant-actions">
              <button 
                className="btn-primary"
                onClick={() => window.open('/reservation', '_blank')}
              >
                Make Reservation
              </button>
              <button 
                className="btn-secondary"
                onClick={() => setShowMenu(!showMenu)}
              >
                {showMenu ? 'Hide Menu' : 'View Menu'}
              </button>
              <button className="btn-outline">
                📞 Call Restaurant
              </button>
            </div>
          </div>
          
          <div className="restaurant-image">
            <img 
              src={restaurants[activeRestaurant].image} 
              alt={restaurants[activeRestaurant].name}
            />
            <div className="image-overlay">
              <button className="view-gallery">📸 View Gallery</button>
            </div>
          </div>
        </div>
        
        {showMenu && (
          <div className="menu-preview">
            <h4>Sample Menu</h4>
            <div className="menu-section">
              <h5>Starters</h5>
              <div className="menu-items">
                <div className="menu-item">
                  <span className="item-name">Tuna Tartare</span>
                  <span className="item-price">$24</span>
                  <span className="item-description">Fresh tuna with avocado and wasabi cream</span>
                </div>
                <div className="menu-item">
                  <span className="item-name">Foie Gras Terrine</span>
                  <span className="item-price">$32</span>
                  <span className="item-description">Served with fig compote and brioche</span>
                </div>
              </div>
            </div>
            <button className="download-menu">
              📥 Download Full Menu (PDF)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DiningRestaurants;