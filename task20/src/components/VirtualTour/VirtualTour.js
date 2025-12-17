import React, { useState } from 'react';
import './VirtualTour.css';

const VirtualTour = () => {
  const [activeRoom, setActiveRoom] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const tourSpots = [
    {
      id: 1,
      name: "Lobby & Reception",
      description: "Experience our grand entrance with marble floors and crystal chandeliers",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      hotspots: [
        { x: 30, y: 40, label: "Concierge Desk" },
        { x: 60, y: 20, label: "Art Gallery" },
        { x: 70, y: 60, label: "Lounge Area" }
      ]
    },
    {
      id: 2,
      name: "Restaurant & Bar",
      description: "360° view of our award-winning restaurant and cocktail bar",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      hotspots: [
        { x: 40, y: 50, label: "Wine Cellar" },
        { x: 20, y: 30, label: "Sushi Counter" },
        { x: 80, y: 40, label: "Live Music Stage" }
      ]
    },
    {
      id: 3,
      name: "Infinity Pool",
      description: "Virtual tour of our rooftop infinity pool with panoramic city views",
      image: "https://images.unsplash.com/photo-1561501878-aabd62634533?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      hotspots: [
        { x: 50, y: 30, label: "Pool Bar" },
        { x: 30, y: 70, label: "Cabanas" },
        { x: 70, y: 50, label: "Sun Deck" }
      ]
    }
  ];

  const startAutoTour = () => {
    setIsPlaying(true);
    let current = 0;
    const interval = setInterval(() => {
      setActiveRoom(current);
      current = (current + 1) % tourSpots.length;
    }, 3000);
    
    setTimeout(() => {
      clearInterval(interval);
      setIsPlaying(false);
    }, 9000);
  };

  return (
    <section className="virtual-tour">
      <div className="container">
        <h2 className="section-title">Virtual Tour</h2>
        <p className="section-subtitle">Explore our hotel from the comfort of your home</p>
        
        <div className="tour-container">
          <div className="tour-viewer">
            <div className="tour-image-container">
              <img 
                src={tourSpots[activeRoom].image} 
                alt={tourSpots[activeRoom].name}
                className="tour-image"
              />
              {tourSpots[activeRoom].hotspots.map((spot, index) => (
                <div 
                  key={index}
                  className="hotspot"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  title={spot.label}
                >
                  <div className="hotspot-dot"></div>
                  <div className="hotspot-label">{spot.label}</div>
                </div>
              ))}
            </div>
            
            <div className="tour-controls">
              <button 
                className="control-btn"
                onClick={() => setActiveRoom(prev => prev === 0 ? tourSpots.length - 1 : prev - 1)}
              >
                ◀
              </button>
              <button 
                className={`play-btn ${isPlaying ? 'playing' : ''}`}
                onClick={startAutoTour}
                disabled={isPlaying}
              >
                {isPlaying ? '▶ Playing...' : '▶ Auto Tour'}
              </button>
              <button 
                className="control-btn"
                onClick={() => setActiveRoom(prev => (prev + 1) % tourSpots.length)}
              >
                ▶
              </button>
            </div>
          </div>
          
          <div className="tour-info">
            <h3>{tourSpots[activeRoom].name}</h3>
            <p>{tourSpots[activeRoom].description}</p>
            
            <div className="tour-thumbnails">
              {tourSpots.map((spot, index) => (
                <div 
                  key={spot.id}
                  className={`thumbnail ${index === activeRoom ? 'active' : ''}`}
                  onClick={() => setActiveRoom(index)}
                >
                  <img src={spot.image} alt={spot.name} />
                  <div className="thumbnail-label">{spot.name}</div>
                </div>
              ))}
            </div>
            
            <div className="vr-option">
              <div className="vr-icon">
                <div className="vr-goggles">🕶️</div>
              </div>
              <div>
                <h4>VR Experience Available</h4>
                <p>Use VR headset for immersive 360° experience</p>
                <button className="vr-btn">Try VR Mode</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;