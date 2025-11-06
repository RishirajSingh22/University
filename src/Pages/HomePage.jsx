import React, { useEffect, useState } from 'react'
import TopImageSection from '../Components/PageComponents/HomeComponents/TopSection'
import HomeImageSlider from '../Components/PageComponents/HomeComponents/HomeImageSlider'
import HomeImageText from '../Components/PageComponents/HomeComponents/HomeImageText'
import DataCount from '../Components/PageComponents/HomeComponents/DataCount'
import MultipleImage from '../Components/PageComponents/HomeComponents/MultipleImages'
import EventGallery from '../Components/PageComponents/HomeComponents/EventGallary'
import Course from '../Components/PageComponents/HomeComponents/Courses'
import PopupImage from '../Components/PageComponents/HomeComponents/PopUpImage'

function Home() {
  const [showPopup, setShowPopup] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!window.hasShownPopup) {
      const img = new Image();
      img.src = "https://i.ibb.co/V0SVf1gr/Whats-App-Image-2025-08-28-at-13-38-24-02c8502b.jpg";

      img.onload = () => {
        setImageLoaded(true);

        // show popup after 2 sec delay once image is loaded
        const timer = setTimeout(() => {
          setShowPopup(true);
          window.hasShownPopup = true; // prevents showing again on route navigation
        }, 2000);

        return () => clearTimeout(timer);
      };
    }
  }, []);

  return (
    <>
      {showPopup && imageLoaded && (
        <PopupImage
          src="https://i.ibb.co/V0SVf1gr/Whats-App-Image-2025-08-28-at-13-38-24-02c8502b.jpg"
          onClose={() => setShowPopup(false)} 
        />
      )}

      <TopImageSection />
      <HomeImageSlider />
      <HomeImageText />
      <MultipleImage />
      <EventGallery />
      <Course />
      <DataCount />
    </>
  )
}

export default Home
