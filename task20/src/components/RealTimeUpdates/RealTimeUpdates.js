import React, { useState, useEffect } from 'react';
import './RealTimeUpdates.css';

const RealTimeUpdates = () => {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState({
    temp: 24,
    condition: 'Sunny',
    humidity: 65
  });
  const [occupancy, setOccupancy] = useState(78);
  const [events, setEvents] = useState([
    { id: 1, type: 'pool', status: 'Open', capacity: '45%', next: 'Cleaning: 10 PM' },
    { id: 2, type: 'spa', status: 'Open', capacity: '30%', next: 'Closing: 9 PM' },
    { id: 3, type: 'restaurant', status: 'Open', capacity: '65%', next: 'Last order: 10:30 PM' },
    { id: 4, type: 'gym', status: '24/7', capacity: '20%', next: 'Peak: 7-9 AM' }
  ]);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'info', message: 'Pool temperature: 82°F', time: '2 min ago' },
    { id: 2, type: 'event', message: 'Live music in lobby: 8 PM', time: '15 min ago' },
    { id: 3, type: 'warning', message: 'Main elevator maintenance: 10 PM-6 AM', time: '1 hour ago' }
  ]);
  const [traffic, setTraffic] = useState({
    toAirport: '45 mins',
    toDowntown: '25 mins',
    condition: 'Moderate'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      
      // Simulate real-time updates
      setOccupancy(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        return Math.min(100, Math.max(50, prev + change));
      });
      
      setEvents(prev => prev.map(event => ({
        ...event,
        capacity: `${Math.floor(Math.random() * 30) + 20}%`
      })));
      
    }, 30000); // Update every 30 seconds

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getAlertIcon = (type) => {
    switch(type) {
      case 'info': return '💡';
      case 'event': return '🎉';
      case 'warning': return '⚠️';
      default: return '📢';
    }
  };

  const getAlertColor = (type) => {
    switch(type) {
      case 'info': return '#3498db';
      case 'event': return '#9b59b6';
      case 'warning': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <section className="real-time-updates" id="updates">
      <div className="container">
        <div className="updates-header">
          <h2 className="section-title">Real-Time Updates</h2>
          <p className="section-subtitle">Live information for your convenience</p>
        </div>

        <div className="updates-grid">
          {/* Time & Weather Widget */}
          <div className="update-card time-weather">
            <div className="card-header">
              <h3>🕒 Current Time & Weather</h3>
              <div className="refresh-badge">Live</div>
            </div>
            <div className="time-display">
              <div className="current-time">{formatTime(time)}</div>
              <div className="current-date">{formatDate(time)}</div>
            </div>
            <div className="weather-display">
              <div className="weather-icon">☀️</div>
              <div className="weather-info">
                <div className="temperature">{weather.temp}°C</div>
                <div className="condition">{weather.condition}</div>
                <div className="humidity">Humidity: {weather.humidity}%</div>
              </div>
            </div>
            <div className="time-zone">
              <span className="zone-label">Timezone:</span>
              <span className="zone-value">EST (UTC-5)</span>
            </div>
          </div>

          {/* Hotel Occupancy */}
          <div className="update-card occupancy">
            <div className="card-header">
              <h3>🏨 Hotel Occupancy</h3>
              <div className="refresh-badge">Updated just now</div>
            </div>
            <div className="occupancy-display">
              <div className="occupancy-value">{occupancy}%</div>
              <div className="occupancy-label">Rooms Occupied</div>
              <div className="occupancy-bar">
                <div 
                  className="occupancy-fill"
                  style={{ width: `${occupancy}%` }}
                ></div>
              </div>
              <div className="occupancy-stats">
                <div className="stat">
                  <span className="stat-label">Available:</span>
                  <span className="stat-value">{100 - occupancy}%</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Check-ins today:</span>
                  <span className="stat-value">42</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Check-outs today:</span>
                  <span className="stat-value">38</span>
                </div>
              </div>
            </div>
          </div>

          {/* Facility Status */}
          <div className="update-card facilities">
            <div className="card-header">
              <h3>🏊 Facility Status</h3>
              <div className="refresh-badge">Live Updates</div>
            </div>
            <div className="facilities-grid">
              {events.map(event => (
                <div key={event.id} className="facility-item">
                  <div className="facility-header">
                    <div className="facility-name">
                      {event.type === 'pool' && '🏊 Pool'}
                      {event.type === 'spa' && '💆 Spa'}
                      {event.type === 'restaurant' && '🍽️ Restaurant'}
                      {event.type === 'gym' && '💪 Gym'}
                    </div>
                    <div className={`facility-status ${event.status === 'Open' ? 'open' : 'closed'}`}>
                      {event.status}
                    </div>
                  </div>
                  <div className="facility-details">
                    <div className="facility-capacity">
                      <span>Capacity:</span>
                      <strong>{event.capacity}</strong>
                    </div>
                    <div className="facility-next">
                      <span>Next:</span>
                      <span>{event.next}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Alerts */}
          <div className="update-card alerts">
            <div className="card-header">
              <h3>📢 Live Alerts & Notifications</h3>
              <div className="refresh-badge">Recent</div>
            </div>
            <div className="alerts-list">
              {alerts.map(alert => (
                <div 
                  key={alert.id} 
                  className="alert-item"
                  style={{ borderLeftColor: getAlertColor(alert.type) }}
                >
                  <div className="alert-icon">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="alert-content">
                    <p>{alert.message}</p>
                    <span className="alert-time">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="view-all-alerts">
              View All Alerts →
            </button>
          </div>

          {/* Traffic & Transportation */}
          <div className="update-card traffic">
            <div className="card-header">
              <h3>🚗 Traffic Conditions</h3>
              <div className="refresh-badge">Live Traffic</div>
            </div>
            <div className="traffic-display">
              <div className="traffic-condition">
                <div className="condition-label">Overall:</div>
                <div className={`condition-value ${traffic.condition.toLowerCase()}`}>
                  {traffic.condition}
                </div>
              </div>
              <div className="traffic-routes">
                <div className="route">
                  <div className="route-destination">✈️ To Airport</div>
                  <div className="route-time">{traffic.toAirport}</div>
                  <div className="route-status">Normal</div>
                </div>
                <div className="route">
                  <div className="route-destination">🏙️ To Downtown</div>
                  <div className="route-time">{traffic.toDowntown}</div>
                  <div className="route-status">Light</div>
                </div>
              </div>
            </div>
            <div className="traffic-tips">
              <p>💡 Tip: Avoid downtown area 4-6 PM for faster travel</p>
            </div>
          </div>

          {/* Digital Concierge */}
          <div className="update-card concierge">
            <div className="card-header">
              <h3>🤖 Digital Concierge</h3>
              <div className="refresh-badge">AI Assistant</div>
            </div>
            <div className="concierge-chat">
              <div className="chat-message bot">
                <p>Hello! I'm your digital concierge. How can I assist you today?</p>
              </div>
              <div className="quick-questions">
                <h4>Quick Questions:</h4>
                <div className="questions-grid">
                  <button className="question-btn">What's for breakfast?</button>
                  <button className="question-btn">Pool hours?</button>
                  <button className="question-btn">Restaurant reservation</button>
                  <button className="question-btn">Local attractions</button>
                </div>
              </div>
              <div className="chat-input">
                <input type="text" placeholder="Ask me anything..." />
                <button className="send-btn">Send</button>
              </div>
            </div>
          </div>
        </div>

        <div className="updates-controls">
          <div className="controls-info">
            <div className="info-item">
              <div className="info-icon">🔄</div>
              <div>
                <strong>Auto-refresh</strong>
                <p>Updates every 30 seconds</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📱</div>
              <div>
                <strong>Mobile Notifications</strong>
                <p>Get alerts on your phone</p>
              </div>
            </div>
          </div>
          <div className="controls-actions">
            <button className="btn-outline">
              🔔 Subscribe to Updates
            </button>
            <button className="btn-primary">
              📲 Download Hotel App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealTimeUpdates;