import React, { useState } from 'react';
import './SmartRoom.css';

const SmartRoom = () => {
  const [roomMode, setRoomMode] = useState('normal');
  const [lights, setLights] = useState({
    main: 75,
    bedside: 50,
    reading: 30,
    bathroom: 100
  });
  const [temperature, setTemperature] = useState(22);
  const [curtains, setCurtains] = useState(50);
  const [entertainment, setEntertainment] = useState({
    tv: false,
    music: false,
    volume: 30
  });
  const [smartFeatures, setSmartFeatures] = useState({
    doNotDisturb: false,
    housekeeping: false,
    privacy: true
  });

  const roomModes = [
    { id: 'normal', name: 'Normal', icon: '🏠', color: '#3498db' },
    { id: 'sleep', name: 'Sleep', icon: '😴', color: '#9b59b6' },
    { id: 'reading', name: 'Reading', icon: '📚', color: '#2ecc71' },
    { id: 'movie', name: 'Movie', icon: '🎬', color: '#e74c3c' },
    { id: 'romantic', name: 'Romantic', icon: '💕', color: '#e84393' },
    { id: 'away', name: 'Away', icon: '🚶', color: '#95a5a6' }
  ];

  const smartDevices = [
    { id: 'lights', name: 'Smart Lighting', icon: '💡', status: 'Connected' },
    { id: 'thermostat', name: 'Climate Control', icon: '🌡️', status: 'Connected' },
    { id: 'curtains', name: 'Motorized Curtains', icon: '🪟', status: 'Connected' },
    { id: 'tv', name: 'Smart TV', icon: '📺', status: 'Connected' },
    { id: 'speakers', name: 'Audio System', icon: '🔊', status: 'Connected' },
    { id: 'sensors', name: 'Room Sensors', icon: '📡', status: 'Connected' }
  ];

  const applyRoomMode = (mode) => {
    setRoomMode(mode);
    switch(mode) {
      case 'sleep':
        setLights({ main: 10, bedside: 5, reading: 0, bathroom: 20 });
        setTemperature(20);
        setCurtains(0);
        setEntertainment({ ...entertainment, tv: false, music: false, volume: 10 });
        break;
      case 'reading':
        setLights({ main: 60, bedside: 80, reading: 100, bathroom: 50 });
        setTemperature(22);
        setCurtains(70);
        setEntertainment({ ...entertainment, music: true, volume: 25 });
        break;
      case 'movie':
        setLights({ main: 5, bedside: 10, reading: 0, bathroom: 15 });
        setTemperature(21);
        setCurtains(0);
        setEntertainment({ ...entertainment, tv: true, music: false, volume: 60 });
        break;
      case 'romantic':
        setLights({ main: 30, bedside: 40, reading: 20, bathroom: 30 });
        setTemperature(23);
        setCurtains(30);
        setEntertainment({ ...entertainment, music: true, volume: 40 });
        break;
      default:
        setLights({ main: 75, bedside: 50, reading: 30, bathroom: 100 });
        setTemperature(22);
        setCurtains(50);
        setEntertainment({ ...entertainment, tv: false, music: false, volume: 30 });
    }
  };

  const toggleDevice = (device) => {
    setEntertainment(prev => ({
      ...prev,
      [device]: !prev[device]
    }));
  };

  const toggleFeature = (feature) => {
    setSmartFeatures(prev => ({
      ...prev,
      [feature]: !prev[feature]
    }));
  };

  return (
    <section className="smart-room" id="smart-room">
      <div className="container">
        <div className="smart-header">
          <h2 className="section-title">Smart Room Control</h2>
          <p className="section-subtitle">Control your room with voice, app, or touch</p>
          <div className="smart-badge">
            <span className="badge-icon">🤖</span>
            <span>AI-Powered Room</span>
          </div>
        </div>

        <div className="smart-controls">
          <div className="room-modes">
            <h3>Room Modes</h3>
            <div className="modes-grid">
              {roomModes.map(mode => (
                <button
                  key={mode.id}
                  className={`mode-btn ${roomMode === mode.id ? 'active' : ''}`}
                  onClick={() => applyRoomMode(mode.id)}
                  style={{ borderColor: mode.color }}
                >
                  <span className="mode-icon">{mode.icon}</span>
                  <span className="mode-name">{mode.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="controls-grid">
            {/* Lighting Control */}
            <div className="control-card lighting">
              <div className="control-header">
                <h4>💡 Lighting</h4>
                <div className="control-status">
                  <div className="status-dot connected"></div>
                  <span>Connected</span>
                </div>
              </div>
              <div className="light-controls">
                <div className="light-slider">
                  <label>Main Lights</label>
                  <div className="slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={lights.main}
                      onChange={(e) => setLights(prev => ({ ...prev, main: parseInt(e.target.value) }))}
                      className="light-slider-input"
                    />
                    <span className="slider-value">{lights.main}%</span>
                  </div>
                </div>
                <div className="light-slider">
                  <label>Bedside</label>
                  <div className="slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={lights.bedside}
                      onChange={(e) => setLights(prev => ({ ...prev, bedside: parseInt(e.target.value) }))}
                      className="light-slider-input"
                    />
                    <span className="slider-value">{lights.bedside}%</span>
                  </div>
                </div>
                <div className="light-presets">
                  <button className="preset-btn" onClick={() => setLights(prev => ({ ...prev, main: 100, bedside: 100, reading: 100 }))}>
                    💡 All On
                  </button>
                  <button className="preset-btn" onClick={() => setLights(prev => ({ ...prev, main: 0, bedside: 0, reading: 0 }))}>
                    🌙 All Off
                  </button>
                </div>
              </div>
            </div>

            {/* Climate Control */}
            <div className="control-card climate">
              <div className="control-header">
                <h4>🌡️ Climate</h4>
                <div className="control-status">
                  <div className="status-dot connected"></div>
                  <span>Connected</span>
                </div>
              </div>
              <div className="temperature-control">
                <div className="temp-display">
                  <span className="temp-value">{temperature}°C</span>
                  <span className="temp-label">Current</span>
                </div>
                <div className="temp-slider">
                  <input
                    type="range"
                    min="16"
                    max="30"
                    value={temperature}
                    onChange={(e) => setTemperature(parseInt(e.target.value))}
                    className="temp-slider-input"
                  />
                  <div className="temp-labels">
                    <span>16°</span>
                    <span>23°</span>
                    <span>30°</span>
                  </div>
                </div>
                <div className="temp-presets">
                  <button className="temp-btn" onClick={() => setTemperature(18)}>
                    ❄️ Cool
                  </button>
                  <button className="temp-btn" onClick={() => setTemperature(22)}>
                    ⚡ Auto
                  </button>
                  <button className="temp-btn" onClick={() => setTemperature(26)}>
                    🔥 Warm
                  </button>
                </div>
              </div>
            </div>

            {/* Entertainment Control */}
            <div className="control-card entertainment">
              <div className="control-header">
                <h4>🎬 Entertainment</h4>
                <div className="control-status">
                  <div className="status-dot connected"></div>
                  <span>Connected</span>
                </div>
              </div>
              <div className="entertainment-controls">
                <div className="device-toggle">
                  <div className="toggle-item">
                    <span>📺 Smart TV</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={entertainment.tv}
                        onChange={() => toggleDevice('tv')}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <span>🔊 Music</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={entertainment.music}
                        onChange={() => toggleDevice('music')}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </div>
                <div className="volume-control">
                  <label>Volume: {entertainment.volume}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={entertainment.volume}
                    onChange={(e) => setEntertainment(prev => ({ ...prev, volume: parseInt(e.target.value) }))}
                    className="volume-slider"
                  />
                </div>
              </div>
            </div>

            {/* Room Features */}
            <div className="control-card features">
              <div className="control-header">
                <h4>⚙️ Room Features</h4>
                <div className="control-status">
                  <div className="status-dot connected"></div>
                  <span>Connected</span>
                </div>
              </div>
              <div className="feature-controls">
                <div className="curtain-control">
                  <label>🪟 Curtains: {curtains}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={curtains}
                    onChange={(e) => setCurtains(parseInt(e.target.value))}
                    className="curtain-slider"
                  />
                  <div className="curtain-buttons">
                    <button className="curtain-btn" onClick={() => setCurtains(0)}>Close</button>
                    <button className="curtain-btn" onClick={() => setCurtains(50)}>Half</button>
                    <button className="curtain-btn" onClick={() => setCurtains(100)}>Open</button>
                  </div>
                </div>
                <div className="feature-toggles">
                  <div className="toggle-item">
                    <span>🚫 Do Not Disturb</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={smartFeatures.doNotDisturb}
                        onChange={() => toggleFeature('doNotDisturb')}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <span>🧹 Housekeeping</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={smartFeatures.housekeeping}
                        onChange={() => toggleFeature('housekeeping')}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <span>🔒 Privacy Mode</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={smartFeatures.privacy}
                        onChange={() => toggleFeature('privacy')}
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="smart-devices">
            <h3>Connected Devices</h3>
            <div className="devices-grid">
              {smartDevices.map(device => (
                <div key={device.id} className="device-card">
                  <div className="device-icon">{device.icon}</div>
                  <div className="device-info">
                    <h5>{device.name}</h5>
                    <div className="device-status">
                      <div className="status-dot connected"></div>
                      <span>{device.status}</span>
                    </div>
                  </div>
                  <button className="device-settings">⚙️</button>
                </div>
              ))}
            </div>
          </div>

          <div className="voice-control">
            <div className="voice-header">
              <h3>🎤 Voice Control</h3>
              <div className="voice-badge">AI Assistant</div>
            </div>
            <div className="voice-commands">
              <div className="command-list">
                <div className="command">
                  <span className="command-text">"Hey Assistant, set room to sleep mode"</span>
                  <button className="try-command">Try</button>
                </div>
                <div className="command">
                  <span className="command-text">"Turn on the lights"</span>
                  <button className="try-command">Try</button>
                </div>
                <div className="command">
                  <span className="command-text">"Set temperature to 22 degrees"</span>
                  <button className="try-command">Try</button>
                </div>
                <div className="command">
                  <span className="command-text">"Order room service"</span>
                  <button className="try-command">Try</button>
                </div>
              </div>
              <div className="voice-input">
                <input type="text" placeholder="Try a voice command..." />
                <button className="voice-btn">🎤</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartRoom;