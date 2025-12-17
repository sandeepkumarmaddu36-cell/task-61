import React from 'react';
import RoomCard from './RoomCard';
import './RoomList.css';

const rooms = [
  {
    id: 1,
    name: "Deluxe Suite",
    description: "Spacious room with king bed and city view",
    price: 299,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    amenities: ["WiFi", "AC", "Mini Bar", "Sea View"]
  },
  {
    id: 2,
    name: "Executive Room",
    description: "Luxurious room with executive lounge access",
    price: 399,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    amenities: ["WiFi", "AC", "Breakfast", "Spa Access"]
  },
  {
    id: 3,
    name: "Presidential Suite",
    description: "Ultimate luxury with private balcony and butler service",
    price: 699,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    amenities: ["WiFi", "AC", "Butler", "Private Pool", "Limo Service"]
  }
];

const RoomList = () => {
  return (
    <section className="room-list" id="rooms">
      <div className="container">
        <h2 className="section-title">Our Rooms & Suites</h2>
        <p className="section-subtitle">Choose from our selection of luxurious accommodations</p>
        
        <div className="rooms-grid">
          {rooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomList;