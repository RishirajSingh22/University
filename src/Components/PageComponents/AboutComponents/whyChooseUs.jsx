import React from 'react';
import styles from './Styles/WhyChooseUs.module.css';

const WhyChooseUs = () => {
  return (
    <section className={styles.whyChooseUs}>
      <div className={styles.container}>
        <div className={styles.imageSection}>
          <img 
            src="https://images.pexels.com/photos/5986453/pexels-photo-5986453.jpeg" // Replace with your own image
            alt="Medical Students"
            className={styles.image}
          />
        </div>

        <div className={styles.contentSection}>
          <h2  data-aos="zoom-in-up">Why Students Choose Us for Gaining Knowledge!</h2>
          <p className={styles.subtitle}  data-aos="zoom-in-up">
            Discover top-notch education with our expert faculty, cutting-edge resources, and personalized support—your path to academic excellence starts here!
          </p>
          <ul className={styles.features}>
            <li  data-aos="zoom-in-up"><strong>✅ Government Approved:</strong> Recognized by H & FW Department Govt. of Odisha, Odisha Nursing Council, Indian Nursing Council.</li>
            <li  data-aos="zoom-in-up"><strong>🎓 University Affiliation:</strong> Affiliated to Odisha University of Health Sciences</li>
            <li  data-aos="zoom-in-up"><strong>🏥 Established Legacy:</strong> Founded in 2011 at Dhodra, Nabarangpur, Odisha.</li>
            <li  data-aos="zoom-in-up"><strong>🔬 Focused Education:</strong> Dedicated to training the next generation of medical, nursing, and allied health professionals.</li>
            <li  data-aos="zoom-in-up"><strong>📚 Quality Learning:</strong> Equipped with modern facilities and an expert teaching faculty.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
