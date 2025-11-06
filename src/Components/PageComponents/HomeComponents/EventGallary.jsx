
import React, { useState, useEffect } from "react";
import styles from "./Styles/EventGallary.module.css";

const EventGallery = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const images = [
    {
      src: "https://i.ibb.co/VcSycjZr/aids-day-rally.jpg",
      alt: "School entrance with columns and signage",
    },
    {
      src: "https://i.ibb.co/ksdrh70t/all-staff.jpg",
      alt: "Modern building with columns and open space",
    },
    {
      src: "https://i.ibb.co/9mpWW1tj/awareness-rally-at-cheptiamba.jpg",
      alt: "Campus view with buildings and palm trees",
    },
    {
      src: "https://i.ibb.co/6Rj2w783/awareness-rally.jpg" ,
      alt: "Cafeteria with 'Lunch Time' sign on wall",
    },
    {
      src: "https://i.ibb.co/XZz8M0HK/awareness-roleplay-at-community.jpg",
      alt: "Campus buildings with walkway and palm trees",
    },
    {
      src: "https://i.ibb.co/V0tJdFQj/blood-donation-camp-2.jpg",
      alt: "Modern conference room with curved counter",
    },
    {
      src: "https://i.ibb.co/v62sGWnJ/blood-donation-camp-participation.jpg",
      alt: "Office meeting room with chairs and cabinets",
    },
    {
      src: "https://i.ibb.co/YKYDJsD/blood-donation-camp.jpg",
      alt: "Campus view with buildings and green space",
    },
    {
      src: "https://i.ibb.co/0pcVznS3/plantation-day-3.jpg" ,
      alt: "Campus buildings with palm trees and walkway",
    },
    {
        src: "https://i.ibb.co/4whXyfpD/cheptiamba-school-visit.jpg",
        alt: "Office meeting room with chairs and cabinets",
      },
      {
        src: "https://i.ibb.co/d0F41hHW/chess-competition.jpg",
        alt: "Campus view with buildings and green space",
      },
      {
        src: "https://i.ibb.co/23D4XxxZ/childrens-day-celebration.jpg",
        alt: "Campus buildings with palm trees and walkway",
      },
      {
        src: "https://i.ibb.co/0RLVhSDL/cleaning-drive.jpg",
        alt: "Campus view with buildings and green space",
      },
      {
        src: "https://i.ibb.co/3mBM4Sq3/cricket-tournament.jpg",
        alt: "Campus buildings with palm trees and walkway",
      },
      {
          src: "https://i.ibb.co/XkkFqdg2/demonstartion-at-cheptiamba.jpg",
          alt: "Office meeting room with chairs and cabinets",
        },
        {
          src: "https://i.ibb.co/bgfPHSgp/flag-hoisting.jpg",
          alt: "Campus view with buildings and green space",
        },
        {
          src: "https://i.ibb.co/F4bh7x83/games.jpg",
          alt: "Campus buildings with palm trees and walkway",
        },
        {
            src: "https://i.ibb.co/TxkbWxnL/independence-day-rally.jpg",
            alt: "Campus view with buildings and green space",
          },
          {
            src: "https://i.ibb.co/nswM56Nv/oath-taking-ceremony-3.jpg",
            alt: "Campus buildings with palm trees and walkway",
          },
          {
              src: "https://i.ibb.co/svhmptYp/preparation-for-heaklth-education.jpg",
              alt: "Office meeting room with chairs and cabinets",
            }
  ];


  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 480);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const visibleImages = isMobile && !showAll ? images.slice(0, 7) : images;

  return (
    <div className={styles.container}>
      <h1 className={styles.EventTitle}>Our Events</h1>
      <p className={styles.EventSubTitle}>Join us for unforgettable experiences! Our events offer unique activities, engaging speakers, and networking opportunities for everyone. Don’t miss out!</p>
      <div className={styles.gallery}>
        {visibleImages.map((image, index) => (
          <div key={index} className={styles.imageContainer}
          data-aos="zoom-in-up"
          >
            <img
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className={styles.image}
            />
          </div>
        ))}
      </div>

      {/* Show More Button only for mobile view and if not all shown */}
      {isMobile && !showAll && (
        <button className={styles.showMoreBtn} onClick={() => setShowAll(true)}>
    Show More <span>&#9660;</span>
  </button>
      )}
    </div>
  );
};

export default EventGallery;
