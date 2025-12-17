import React, { useState, useEffect } from 'react';
import './WeatherWidget.css';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock weather data - in a real app, you would fetch from a weather API
  const mockWeather = {
    temperature: 24,
    condition: 'Sunny',
    humidity: 65,
    wind: 12,
    icon: '☀️',
    forecast: [
      { day: 'Today', high: 24, low: 18, condition: '☀️' },
      { day: 'Tomorrow', high: 26, low: 19, condition: '⛅' },
      { day: 'Wed', high: 23, low: 17, condition: '🌧️' },
      { day: 'Thu', high: 25, low: 18, condition: '☀️' }
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWeather(mockWeather);
      setLoading(false);
    }, 1000);
  }, []);

  const getWeatherAdvice = (condition) => {
    const advice = {
      '☀️': 'Perfect day for the pool!',
      '⛅': 'Great for outdoor activities',
      '🌧️': 'Perfect day for spa treatments',
      '⛈️': 'Cozy day indoors recommended',
      '❄️': 'Hot chocolate by the fireplace!'
    };
    return advice[condition] || 'Enjoy your stay!';
  };

  if (loading) {
    return (
      <div className="weather-widget loading">
        <div className="loading-spinner"></div>
        <p>Loading weather...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-widget error">
        <p>Unable to load weather data</p>
      </div>
    );
  }

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3>Current Weather</h3>
        <div className="current-weather">
          <div className="weather-icon-large">{weather.icon}</div>
          <div className="weather-main">
            <div className="temperature">{weather.temperature}°C</div>
            <div className="condition">{weather.condition}</div>
            <div className="advice">{getWeatherAdvice(weather.icon)}</div>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail">
          <span>💧</span>
          <div>
            <strong>Humidity</strong>
            <p>{weather.humidity}%</p>
          </div>
        </div>
        <div className="detail">
          <span>💨</span>
          <div>
            <strong>Wind</strong>
            <p>{weather.wind} km/h</p>
          </div>
        </div>
      </div>

      <div className="weather-forecast">
        <h4>4-Day Forecast</h4>
        <div className="forecast-grid">
          {weather.forecast.map((day, index) => (
            <div key={index} className="forecast-day">
              <div className="day">{day.day}</div>
              <div className="forecast-icon">{day.condition}</div>
              <div className="temps">
                <span className="high">{day.high}°</span>
                <span className="low">{day.low}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="weather-refresh" onClick={() => window.location.reload()}>
        ↻ Refresh
      </button>
    </div>
  );
};

export default WeatherWidget;