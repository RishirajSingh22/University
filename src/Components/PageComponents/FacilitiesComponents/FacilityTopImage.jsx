import React from "react";
import style from './Styles/FacilityTopImage.module.css';

function FacilityTopImage() {
  return (
    <div className={style.pageHeading}>
      <div className={style.pageHeadingContent}>
        <h2 className={style.facilityHeading} data-aos="zoom-in-up">Our Facilities</h2>
        <p className={style.breadcrumbText} data-aos="zoom-in-up">HOME - Facilities</p>
      </div>
    </div>
  );
}

export default FacilityTopImage;
