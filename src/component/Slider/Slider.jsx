// ImageSlider.js
import React, { useState, useEffect } from 'react';
import './Slider.css';

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true); // For fade transition

  // Array of JSX <img> elements
  const images = [
    <img src="/images/slider1.webp" alt="Slide 1" className="slider-image" key="1" />,
    <img src="/images/slider2.webp" alt="Slide 2" className="slider-image" key="2" />,
    <img src="/images/slider3.webp" alt="Slide 3" className="slider-image" key="3" />,
    <img src="/images/slider4.webp" alt="Slide 4" className="slider-image" key="4" />
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
        setFade(true);
      }, 500); // Match transition duration
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [images.length]);

  const goToPrevious = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
      setFade(true);
    }, 500); // Match transition duration
  };

  const goToNext = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
      setFade(true);
    }, 500); // Match transition duration
  };

  return (
    <div className="slider-container">
      <button className="prev-button" onClick={goToPrevious}>❮</button>
      <div className={`slider-image-container ${fade ? 'fade-in' : 'fade-out'}`}>
        {images[currentIndex]}
      </div>
      <button className="next-button" onClick={goToNext}>❯</button>
    </div>
  );
};

export default ImageSlider;




