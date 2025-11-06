import React from "react";
import styles from "./Styles/Courses.module.css";

const Course = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Courses Offered</h2>
      <div className={styles.cardContainer}>
        <div className={`${styles.card} ${styles.card1}`}>
          <div className={styles.innerCardContainer} data-aos="zoom-in-up">
            <div className={`${styles.innerCard}`}>
              <div className={styles.imageContainer}>
                <img
                  src="https://i.ibb.co/QFFBV9R8/OIP.webp"
                  alt="Image 1"
                />
              </div>
              <div>
                <h6 className={styles.courseName}>
                  Auxiliary Nurse and Midwife (Anm)
                </h6>

                <p>
                  The Candidates musthave passed 10+2 from CHSE Odisha or
                  equivalent
                </p>
              </div>
            </div>

            <div className={styles.innerCard} data-aos="zoom-in-up">
              <div className={styles.imageContainer}>
                <img
                  src="https://i.ibb.co/WNNhsCD7/nursingdegreesprgb1810-788x525.jpg"
                  alt="Image 2"
                />
              </div>
              <div>
                <h6 className={styles.courseName}>
                  General Nursing and Midwifery(GNM)
                </h6>

                <p>
                  The candidates must have passed 10+2 from CHSE Odisha or
                  equivalent
                </p>
              </div>
            </div>
        
          <div className={styles.innerCard}>
              <div className={styles.imageContainer}>
                <img
                  src="https://i.ibb.co/qY33pScZ/bigstock-Nurse-120324269.jpg"
                  alt="Image 3"
                />
              </div>
              <div>
                <h6 className={styles.courseName}>Basic B.Sc. (Nursing)</h6>

                <p>
                  The candidates must have passed 10+2 or equivalent examination
                  with Science (Physics, Chemistry & Biology) from…
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.card2}>
          <div className={styles.innerCardContainer} data-aos="zoom-in-up">
          

    <div className={styles.innerCard} data-aos="zoom-in-up">
              <div className={styles.imageContainer}>
                <img
                  src="https://i.ibb.co/ym4VPWHQ/raley1img2-1596896120757.jpg"
                  alt="Image 2"
                />
              </div>
              <div>
                <h6 className={styles.courseName}>
                  Post Basic B.Sc. (Nursing)
                </h6>

                <p>
                  The candidate must be a domicile of Odisha /permanent resident
                  of Odisha / native of Odisha(applicable…
                </p>
              </div>
            </div>

            <div className={styles.innerCard} data-aos="zoom-in-up">
              <div className={styles.imageContainer}>
                <img
                  src="https://i.ibb.co/ymXCzQ2N/studio-portrait-smiling-confident-young-brunette-doctor-woman-surgical-uniform-posing-lig-1051170-10.jpg"
                  alt="Image 4"
                />
              </div>
              <div>
                <h6 className={styles.courseName}>M.Sc. (Nursing)</h6>

                <p>
                  The candidates must be a Domicile of Odisha /permanent
                  resident of Odisha / native of Odisha Applicable for …
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;
