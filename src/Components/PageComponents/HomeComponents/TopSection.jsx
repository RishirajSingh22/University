import React, { useEffect, useRef, useState } from "react";
import style from "./styles/TopSection.module.css";

const images = [
  "https://i.ibb.co/0RDpwprT/IMG-3390.jpg" ,
  "https://i.ibb.co/Q7Vxg56N/IMG-3387.jpg",
  "https://i.ibb.co/CNd8JBk/IMG-3386.jpg",
  "https://i.ibb.co/ycg2cqh4/IMG-3384.jpg",
  "https://i.ibb.co/tPYQx3kB/IMG-3385.jpg"
  // "https://th.bing.com/th/id/OIP.aP7jW47mpGhhxInQHftuwwHaE6?cb=iwc2&w=650&h=431&rs=1&pid=ImgDetMain"
];

const TopImageSection = () => {
  const [index, setIndex] = useState(1); // Start from 1 (since we'll prepend + append clones)
  const sliderRef = useRef(null);
  const transitionDuration = 1000; // ms

  const extendedImages = [images[images.length - 1], ...images, images[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.style.transition = `transform ${transitionDuration}ms ease-in-out`;
    slider.style.transform = `translateX(-${index * 100}%)`;

    const resetTransition = () => {
      // When reaching clone of first or last, reset position immediately
      if (index === extendedImages.length - 1) {
        setTimeout(() => {
          slider.style.transition = "none";
          setIndex(1);
          slider.style.transform = `translateX(-100%)`;
        }, transitionDuration);
      }

      if (index === 0) {
        setTimeout(() => {
          slider.style.transition = "none";
          setIndex(extendedImages.length - 2);
          slider.style.transform = `translateX(-${(extendedImages.length - 2) * 100}%)`;
        }, transitionDuration);
      }
    };

    resetTransition();
  }, [index, extendedImages.length]);

  return (
    <section className={style.sliderWrapper}>
      <div className={style.slider} ref={sliderRef}>
        {extendedImages.map((img, i) => (
          <div
            key={i}
            className={style.slide}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </div>

      <div className={`container ${style.textContent}`} data-aos="fade-left">
        <h1 className={style.heading}>
          UG COURSES | PG COURSES
          <br />
          <span>ADMISSION OPEN NOW </span>
        </h1>
        <p className={style.Acadmic}>FOR ACADEMIC YEAR 2025-26</p>
      </div>
    </section>
  );
};

export default TopImageSection;
