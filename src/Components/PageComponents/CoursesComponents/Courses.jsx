import React from 'react';
import styles from './Styles/Courses.module.css';

const courses = [
  {
    title: "Auxiliary Nurse and Midwife (ANM)",
    eligibility: "The candidates must have passed 10+2 from CHSE Odisha or equivalent",
    image: "https://i.ibb.co/66LvdhL/pexels-photo-27666717.jpg",
  },
  {
    title: "General Nursing and Midwifery(GNM)",
    eligibility: "The candidates must have passed 10+2 from CHSE Odisha or equivalent",
    image: "https://i.ibb.co/WNNhsCD7/nursingdegreesprgb1810-788x525.jpg",
  },
  {
    title: "Basic B.Sc. (Nursing)",
    eligibility: "10+2 or equivalent examination with Science (Physics, Chemistry & Biology)",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Post Basic B.Sc. (Nursing)",
    eligibility: "Must be a domicile of Odisha / permanent resident / native of Odisha",
    image: "https://i.ibb.co/ymXCzQ2N/studio-portrait-smiling-confident-young-brunette-doctor-woman-surgical-uniform-posing-lig-1051170-10.jpg",
  },
  {
    title: "M.Sc. (Nursing)",
    eligibility: "Must be a Domicile / permanent resident / native of Odisha",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
  },
];

const Courses = () => {
  return (
    <section className={styles.courseSection}>
      <div className={styles.container}>
        <h2 className={styles.heading} data-aos="zoom-in-up">Our Nursing Courses</h2>
        <p className={styles.subheading} data-aos="zoom-in-up">Explore our specialized nursing programs designed for excellence in healthcare.</p>
        <div className={styles.grid}>
          {courses.map((course, index) => (
            <div className={styles.card} key={index} data-aos="zoom-in-up">
              <img src={course.image} alt={course.title} className={styles.image} />
              <div className={styles.cardContent}>
                <h3 className={styles.title}>{course.title}</h3>
                <p className={styles.eligibility}>{course.eligibility}</p>
               
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
