import React from 'react';
import './RoomList.css';

const RoomCard = ({ room }) => {
  return (
    <div className="room-card">
      <div className="room-image">
        <img src={room.image} alt={room.name} />
        <div className="room-price">${room.price}<span>/night</span></div>
      </div>
      <div className="room-content">
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <div className="room-amenities">
          {room.amenities.map((amenity, index) => (
            <span key={index} className="amenity-tag">{amenity}</span>
          ))}
        </div>
        <button className="btn-primary">Book Now</button>
      </div>
    </div>
  );
};

export default RoomCard;