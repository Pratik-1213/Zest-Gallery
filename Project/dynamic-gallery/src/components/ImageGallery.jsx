// src/components/ImageGallery.jsx
import React from 'react';
import '../styles/ImageGallery.css';

// This component receives a list of images and a click handler function as props
const ImageGallery = ({ images, onImageClick }) => {
  return (
    <div className="gallery-container">
      {/* We use .map() to dynamically create an item for each image in the array */}
      {images.map((image, index) => (
        <div 
          key={image.id} 
          className="gallery-item" 
          onClick={() => onImageClick(index)} // Pass the index of the clicked image
        >
          <img src={image.src} alt={image.alt} />
          <div className="overlay">
            <span>&#43;</span> {/* Plus icon for zoom */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;