import React from 'react';
import styles from './Styles/HomeImageSlider.module.css';

const images = [
  'https://i.ibb.co/v64MbwKg/APOLLO-HOSPITALS-LOGO-1536x804.jpg',
  'https://i.ibb.co/fdnGSpPV/OIP.jpg',
  'https://i.ibb.co/yBkphqH9/Nua-Odisha-114077-kids-logo.jpg',
  'https://i.ibb.co/1J2qF431/OIP-1.jpg',


  'https://i.ibb.co/9HYCxwzX/OIP-2.jpg'
];

const HomeImageSlider = () => {
  return (
    <div className={styles.sliderWrapper} >
      <div className={styles.slider}  >
        {images.map((src, index) => (
          <div
            className={styles.slide}
            key={index}
            data-aos="zoom-in-up"
            data-aos-delay={index * 200}
          >
            <img src={src} alt={`Slide ${index + 1}`} />
          </div>
        ))}

      </div>
    </div>
  );
};

export default HomeImageSlider;
