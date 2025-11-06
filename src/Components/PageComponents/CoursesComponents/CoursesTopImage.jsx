import React from "react";
import style from './Styles/CoursesTopImage.module.css';

function CourseTopImage() {
  return (
    <div className={style.pageHeading}>
      <div className={style.pageHeadingContent}>
        <h2 className={style.facilityHeading} data-aos="zoom-in-up">Courses</h2>
        <p className={style.breadcrumbText} data-aos="zoom-in-up">HOME - Courses</p>
      </div>
    </div>
  );
}

export default CourseTopImage;
