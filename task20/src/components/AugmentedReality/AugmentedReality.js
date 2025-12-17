import React, { useState } from 'react';
import './AugmentedReality.css';

const AugmentedReality = () => {
  const [arMode, setArMode] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [furniturePreview, setFurniturePreview] = useState(null);

  const arFeatures = [
    {
      id: 1,
      title: 'Room Preview',
      description: 'View rooms in AR before booking',
      icon: '🏨',
      action: 'Scan Room QR Code'
    },
    {
      id: 2,
      title: 'Virtual Furniture',
      description: 'Place furniture in your room virtually',
      icon: '🛋️',
      action: 'Try Furniture'
    },
    {
      id: 3,
      title: 'Art Gallery AR',
      description: 'View hotel art in augmented reality',
      icon: '🖼️',
      action: 'View Art'
    },
    {
      id: 4,
      title: 'Menu Preview',
      description: 'See 3D food models from our menu',
      icon: '🍽️',
      action: 'View Menu'
    }
  ];

  const virtualFurniture = [
    { id: 1, name: 'Modern Sofa', type: 'Living', price: '$1,200', icon: '🛋️' },
    { id: 2, name: 'King Size Bed', type: 'Bedroom', price: '$2,500', icon: '🛏️' },
    { id: 3, name: 'Desk Setup', type: 'Office', price: '$800', icon: '💻' },
    { id: 4, name: 'Dining Set', type: 'Dining', price: '$1,800', icon: '🍽️' },
    { id: 5, name: 'Yoga Corner', type: 'Wellness', price: '$600', icon: '🧘' },
    { id: 6, name: 'Kids Play Area', type: 'Children', price: '$900', icon: '🧸' }
  ];

  const startARScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setArMode(true);
      setSelectedRoom({
        name: 'Deluxe Suite',
        view: '360° View Activated',
        features: ['Walkthrough enabled', 'Furniture placement available', 'Measurements visible']
      });
    }, 2000);
  };

  const placeFurniture = (item) => {
    setFurniturePreview(item);
  };

  return (
    <section className="augmented-reality" id="ar">
      <div className="container">
        <div className="ar-header">
          <h2 className="section-title">Augmented Reality</h2>
          <p className="section-subtitle">Experience our hotel through advanced AR technology</p>
          <div className="ar-badge">
            <span className="badge-icon">🔮</span>
            <span>Cutting-edge Technology</span>
          </div>
        </div>

        {!arMode ? (
          <>
            <div className="ar-intro">
              <p>Use your smartphone or tablet to explore our hotel in augmented reality. Preview rooms, place virtual furniture, and interact with hotel features before you arrive.</p>
            </div>

            <div className="ar-features">
              <h3>AR Features</h3>
              <div className="features-grid">
                {arFeatures.map(feature => (
                  <div key={feature.id} className="feature-card">
                    <div className="feature-icon">{feature.icon}</div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                    <button 
                      className="ar-action-btn"
                      onClick={() => feature.id === 1 ? startARScan() : placeFurniture(feature)}
                    >
                      {feature.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="ar-setup">
              <h3>📱 How to Use AR</h3>
              <div className="setup-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Enable Camera Access</h4>
                    <p>Allow camera permissions for AR experience</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Scan QR Code</h4>
                    <p>Scan room QR codes or use markerless AR</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Explore in AR</h4>
                    <p>Move around and interact with virtual objects</p>
                  </div>
                </div>
              </div>
            </div>

            {scanning && (
              <div className="scanning-overlay">
                <div className="scanning-animation">
                  <div className="scan-line"></div>
                  <p>Scanning environment...</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="ar-experience">
            <div className="ar-controls">
              <button className="back-btn" onClick={() => setArMode(false)}>
                ← Exit AR
              </button>
              <div className="ar-info">
                <span className="ar-status">AR Active</span>
                <span className="battery">🔋 85%</span>
              </div>
            </div>

            <div className="ar-viewport">
              <div className="ar-placeholder">
                <div className="room-model">
                  <div className="room-walls">
                    <div className="wall"></div>
                    <div className="wall"></div>
                    <div className="wall"></div>
                    <div className="wall"></div>
                  </div>
                  <div className="room-features">
                    <div className="window">🪟</div>
                    <div className="door">🚪</div>
                    <div className="bed">🛏️</div>
                  </div>
                  {furniturePreview && (
                    <div className="virtual-furniture">
                      <div className="furniture-preview">
                        {furniturePreview.icon} {furniturePreview.name}
                      </div>
                    </div>
                  )}
                </div>
                <div className="ar-instructions">
                  <p>Move device to explore • Tap to place objects • Pinch to zoom</p>
                </div>
              </div>
            </div>

            <div className="ar-tools">
              <div className="tool-category">
                <h4>Virtual Furniture</h4>
                <div className="furniture-grid">
                  {virtualFurniture.map(item => (
                    <button
                      key={item.id}
                      className="furniture-item"
                      onClick={() => placeFurniture(item)}
                    >
                      <span className="furniture-icon">{item.icon}</span>
                      <span className="furniture-name">{item.name}</span>
                      <span className="furniture-price">{item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ar-actions">
                <button className="ar-tool">
                  <span>📏</span>
                  <span>Measure</span>
                </button>
                <button className="ar-tool">
                  <span>🎨</span>
                  <span>Colors</span>
                </button>
                <button className="ar-tool">
                  <span>📸</span>
                  <span>Capture</span>
                </button>
                <button className="ar-tool">
                  <span>🔊</span>
                  <span>Audio Guide</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="ar-compatibility">
          <h3>Device Compatibility</h3>
          <div className="devices-grid">
            <div className="device">
              <div className="device-icon">📱</div>
              <h4>iOS Devices</h4>
              <p>iPhone 8+ with ARKit</p>
            </div>
            <div className="device">
              <div className="device-icon">📱</div>
              <h4>Android</h4>
              <p>ARCore supported devices</p>
            </div>
            <div className="device">
              <div className="device-icon">🖥️</div>
              <h4>Web AR</h4>
              <p>Chrome, Safari browsers</p>
            </div>
            <div className="device">
              <div className="device-icon">👓</div>
              <h4>AR Glasses</h4>
              <p>Coming soon</p>
            </div>
          </div>
        </div>

        <div className="ar-cta">
          <div className="cta-content">
            <h3>Ready to Experience AR?</h3>
            <p>Download our AR app for enhanced features and offline access</p>
          </div>
          <div className="cta-actions">
            <button className="btn-primary">
              <span>📲</span> Download App
            </button>
            <button className="btn-outline">
              <span>🎥</span> Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AugmentedReality;