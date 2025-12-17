import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    roomType: 'deluxe'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking submitted for ${formData.roomType} room!`);
    // You would typically send this to your backend here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="booking-form-container">
      <h3>Book Your Stay</h3>
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label>Check-in</label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Check-out</label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Room Type</label>
          <select name="roomType" value={formData.roomType} onChange={handleChange}>
            <option value="deluxe">Deluxe Suite</option>
            <option value="executive">Executive Room</option>
            <option value="presidential">Presidential Suite</option>
            <option value="family">Family Suite</option>
          </select>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Adults</label>
            <input
              type="number"
              name="adults"
              min="1"
              max="4"
              value={formData.adults}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Children</label>
            <input
              type="number"
              name="children"
              min="0"
              max="3"
              value={formData.children}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <button type="submit" className="btn-primary">Check Availability</button>
      </form>
    </div>
  );
};

export default BookingForm;