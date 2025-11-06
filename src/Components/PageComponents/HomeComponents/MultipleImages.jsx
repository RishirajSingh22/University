import React from 'react'
import styles from "./Styles/MultipleImages.module.css"

function MultipleImage() {

  const images = [
    {
      src: "https://i.ibb.co/PZmW9Xn4/Whats-App-Image-2025-09-02-at-19-48-18-a63f1396.jpg",
      alt: "School entrance with columns and signage",
    },
    {
      src: "https://i.ibb.co/ZRx3m8gy/Whats-App-Image-2025-09-02-at-19-43-10-cd70d624.jpg",
      alt: "Modern building with columns and open space",
    },
    {
      src: "https://i.ibb.co/M5xyr1X9/Whats-App-Image-2025-09-02-at-19-43-10-ca088cfb.jpg",
      alt: "Campus view with buildings and palm trees",
    },
    {
      src: "https://i.ibb.co/sBphM0m/Whats-App-Image-2025-09-02-at-19-43-11-ab527140.jpg" ,
      alt: "Cafeteria with 'Lunch Time' sign on wall",
    },
    {
      src: "https://i.ibb.co/zVq4WydX/Whats-App-Image-2025-09-02-at-19-43-11-1302bb14.jpg",
      alt: "Campus buildings with walkway and palm trees",
    },
    {
      src: "https://i.ibb.co/0j2k92rz/Whats-App-Image-2025-09-02-at-19-43-12-16c12d42.jpg",
      alt: "Modern conference room with curved counter",
    },
    {
      src: "https://i.ibb.co/3YVsDWVm/Whats-App-Image-2025-09-02-at-19-43-12-1b5514d2.jpg",
      alt: "Office meeting room with chairs and cabinets",
    },
    {
      src: "https://i.ibb.co/DfxcWN8d/Screenshot-2025-09-02-185842.png",
      alt: "Campus view with buildings and green space",
    },
    {
      src: "https://i.ibb.co/ZRJj04ZT/Screenshot-2025-09-02-185901.png",
      alt: "Campus buildings with palm trees and walkway",
    },
  ]

  return (
    <div className={styles.container}>
      <h1 className={styles.ImageTitle}>Our Project Expansion</h1>
      <div className={styles.gallery}>
        {images.map((image, index) => (
          <div key={index} className={styles.imageContainer}
            data-aos="zoom-in-up"
            data-aos-delay={index * 100}>
            <img src={image.src || "/placeholder.svg"} alt={image.alt} fill className={styles.image} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default MultipleImage
