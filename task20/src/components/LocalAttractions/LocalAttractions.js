import React, { useState } from 'react';
import './LocalAttractions.css';

const attractions = [
  {
    id: 1,
    name: "City Museum of Art",
    category: "Culture",
    distance: "0.5 miles",
    description: "World-renowned art museum with contemporary and classical collections",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    price: "$$",
    hours: "10 AM - 6 PM",
    featured: true
  },
  {
    id: 2,
    name: "Central Park",
    category: "Nature",
    distance: "1.2 miles",
    description: "Largest urban park with lakes, walking trails, and gardens",
    image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    price: "Free",
    hours: "6 AM - 1 AM",
    featured: true
  },
  {
    id: 3,
    name: "Historic District",
    category: "History",
    distance: "0.8 miles",
    description: "Preserved historical buildings and guided walking tours",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    price: "$",
    hours: "24/7",
    featured: false
  },
  {
    id: 4,
    name: "Shopping District",
    category: "Shopping",
    distance: "0.3 miles",
    description: "Luxury boutiques and designer stores",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    price: "$$$",
    hours: "10 AM - 9 PM",
    featured: true
  },
  {
    id: 5,
    name: "Symphony Hall",
    category: "Entertainment",
    distance: "1.5 miles",
    description: "Acclaimed concert venue with nightly performances",
    image: "data:image/jpeg;base64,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",
    rating: 4.8,
    price: "$$",
    hours: "Box Office: 12 PM - 8 PM",
    featured: false
  },
  {
    id: 6,
    name: "Riverfront Walk",
    category: "Recreation",
    distance: "0.7 miles",
    description: "Scenic walking path along the river with restaurants",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    price: "Free",
    hours: "24/7",
    featured: false
  }
];

const categories = ['All', 'Culture', 'Nature', 'History', 'Shopping', 'Entertainment', 'Recreation'];

const LocalAttractions = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'

  const filteredAttractions = selectedCategory === 'All' 
    ? attractions 
    : attractions.filter(attraction => attraction.category === selectedCategory);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>
        ★
      </span>
    ));
  };

  const AttractionCard = ({ attraction }) => (
    <div className="attraction-card">
      {attraction.featured && <div className="featured-badge">Featured</div>}
      <div className="attraction-image">
        <img src={attraction.image} alt={attraction.name} />
        <div className="attraction-category">{attraction.category}</div>
      </div>
      <div className="attraction-content">
        <div className="attraction-header">
          <h3>{attraction.name}</h3>
          <div className="attraction-meta">
            <span className="distance">📍 {attraction.distance}</span>
            <span className="price">{attraction.price}</span>
          </div>
        </div>
        <p className="attraction-description">{attraction.description}</p>
        <div className="attraction-details">
          <div className="detail">
            <strong>Hours:</strong> {attraction.hours}
          </div>
          <div className="detail">
            <strong>Rating:</strong> 
            <div className="rating">
              {renderStars(attraction.rating)}
              <span className="rating-number">{attraction.rating}</span>
            </div>
          </div>
        </div>
        <div className="attraction-actions">
          <button 
            className="btn-primary"
            onClick={() => setSelectedAttraction(attraction)}
          >
            More Info
          </button>
          <button className="btn-outline">
            🚕 Get Directions
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section className="local-attractions" id="attractions">
      <div className="container">
        <div className="attractions-header">
          <div>
            <h2 className="section-title">Local Attractions</h2>
            <p className="section-subtitle">Explore what's around our hotel</p>
          </div>
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              ⬜ Grid
            </button>
            <button 
              className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              🗺️ Map
            </button>
          </div>
        </div>
        
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        {viewMode === 'grid' ? (
          <div className="attractions-grid">
            {filteredAttractions.map(attraction => (
              <AttractionCard key={attraction.id} attraction={attraction} />
            ))}
          </div>
        ) : (
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-marker" style={{ top: '30%', left: '40%' }}>📍</div>
              <div className="map-marker" style={{ top: '50%', left: '60%' }}>📍</div>
              <div className="map-marker" style={{ top: '70%', left: '30%' }}>📍</div>
              <div className="map-marker" style={{ top: '40%', left: '20%' }}>📍</div>
              <div className="hotel-location">🏨 Hotel</div>
              <p>Interactive map showing nearby attractions</p>
            </div>
            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-dot hotel"></span>
                <span>Our Hotel</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot attraction"></span>
                <span>Attractions</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="concierge-tips">
          <div className="tips-header">
            <h3>💡 Concierge Tips</h3>
            <span className="tips-badge">Local Insights</span>
          </div>
          <div className="tips-content">
            <div className="tip">
              <h4>Best Time to Visit Museums</h4>
              <p>Weekday afternoons (2-4 PM) are less crowded. Free admission on first Sundays.</p>
            </div>
            <div className="tip">
              <h4>Transportation</h4>
              <p>Use hotel shuttle service for main attractions. Metro cards available at concierge.</p>
            </div>
            <div className="tip">
              <h4>Hidden Gems</h4>
              <p>Ask about the rooftop garden tour - exclusive to hotel guests on weekends.</p>
            </div>
          </div>
          <button className="btn-outline">
            📞 Ask Concierge for More Tips
          </button>
        </div>
        
        {selectedAttraction && (
          <div className="attraction-modal-overlay">
            <div className="attraction-modal">
              <div className="modal-header">
                <h3>{selectedAttraction.name}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setSelectedAttraction(null)}
                >
                  ×
                </button>
              </div>
              <div className="modal-content">
                <img src={selectedAttraction.image} alt={selectedAttraction.name} />
                <div className="modal-info">
                  <div className="info-grid">
                    <div className="info-item">
                      <strong>Category:</strong>
                      <span>{selectedAttraction.category}</span>
                    </div>
                    <div className="info-item">
                      <strong>Distance:</strong>
                      <span>{selectedAttraction.distance} from hotel</span>
                    </div>
                    <div className="info-item">
                      <strong>Price Range:</strong>
                      <span>{selectedAttraction.price}</span>
                    </div>
                    <div className="info-item">
                      <strong>Hours:</strong>
                      <span>{selectedAttraction.hours}</span>
                    </div>
                  </div>
                  <div className="modal-description">
                    <h4>About</h4>
                    <p>{selectedAttraction.description}</p>
                  </div>
                  <div className="modal-actions">
                    <button className="btn-primary">Book Tour</button>
                    <button className="btn-outline">Get Tickets</button>
                    <button className="btn-outline">Transportation Options</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LocalAttractions;