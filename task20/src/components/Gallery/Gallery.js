import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400', alt: 'Hotel Room' },
    { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400', alt: 'Pool' },
    { src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400', alt: 'Restaurant' },
    { src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400', alt: 'Spa' },
    { src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400', alt: 'Lobby' },
    { src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', alt: 'Gym' },
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="section-title">Hotel Gallery</h2>
        <p className="section-subtitle">Take a virtual tour of our luxurious facilities</p>
        
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div key={index} className="gallery-item">
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
