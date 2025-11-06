import React from 'react'
import style from "./Styles/ImageSection.module.css"


const AboutImgSection = () => {
  return (
    <section>
      {" "}
      <div className={`contaner-fluid ${style.ecosystem}`}>
        <div className={` ${style.visionariHeading}`}>
          <p className={`mx-auto ${style.p1}`}  data-aos="zoom-in-up">"Who We Are & What We Stand For"</p>
  
        </div>
      </div>
    </section>
  )
}

export default AboutImgSection;