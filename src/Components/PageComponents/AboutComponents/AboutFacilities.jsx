import React from 'react';
import styles from './Styles/AboutFacilities.module.css';

const facilities = [
  {
    title: "Standard Education & Study Tour",
    description:
      "Experience high-quality education with study tours to diverse multi-specialty hospitals for comprehensive medical insights.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Campus Selection (100% Placement)",
    description:
      "Guaranteed 100% job placement through campus selection, ensuring a secure and successful career start for graduates.",
    image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "National and International Exposure",
    description:
      "Gain valuable insights and broaden perspectives through exposure to national and international experiences and opportunities.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

const AboutFacilities = () => {
  return (
    <section className={styles.facilitiesSection}>
      <div className={styles.container}>
        <h2 className={styles.title}  data-aos="zoom-in-up">Our Facilities</h2>
        <p className={styles.subtitle}  data-aos="zoom-in-up">
          Discover the top-tier resources and support that set us apart.
        </p>
        <div className={styles.grid}>
          {facilities.map((facility, index) => (
            <div className={styles.card} key={index}  data-aos="zoom-in-up">
              <div className={styles.imageWrapper}>
                <img
                  src={facility.image}
                  alt={facility.title}
                  className={styles.image}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{facility.title}</h3>
                <p className={styles.cardDesc}>{facility.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.buttonWrapper}>
          <a href="/facilities" className={styles.allFacilitiesBtn}>
            All Facilities <span className={styles.arrow}>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutFacilities;
