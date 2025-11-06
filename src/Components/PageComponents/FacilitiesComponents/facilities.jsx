import React from 'react';
import styles from './Styles/Facilities.module.css';

const facilities = [
  {
    title: "Separate Hostel Facility (for Both Male & Female)",
    description:
      "Separate hostel facilities for male and female students, ensuring comfort, safety, and privacy for all.",
    image: "https://i.ibb.co/HDKBmP1V/photo-1555854877-bab0e564b8d5.jpg"
  },
  {
    title: "Canteen Facility for Fooding",
    description:
      "A convenient canteen offering a variety of meals and snacks for students and staff.",
    image: "https://i.ibb.co/KjNfGMxS/dsc1087.webp"
  },
  {
    title: "Post Matric Scholarship (PMS)",
    description:
      "Provision for SC, ST, OBC, SEBC & Minority Community students as per Govt. of Odisha.",
    image: "https://i.ibb.co/FLwZDbrC/bg-scholarship-college-001-zimmytws.jpg"
  },
  {
    title: "Well Equipped Laboratory",
    description:
      "State-of-the-art laboratory featuring advanced equipment for comprehensive scientific research and innovative experiments.",
    image: "https://i.ibb.co/jvYBwrxk/OIP.jpg"
  },
  {
    title: "Library",
    description:
      "A cozy library filled with diverse books, offering a serene environment for reading and learning.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Audio / Video (Projector) Class",
    description:
      "Learn to operate and integrate audio and video systems, including projectors, for seamless multimedia presentations.",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Standard Education & Study Tour",
    description:
      "Experience high-quality education with study tours to diverse multi-specialty hospitals for comprehensive medical insights.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Campus Selection (100% Placement)",
    description:
      "Guaranteed 100% job placement through campus selection, ensuring a secure and successful career start for graduates.",
    image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "National and International Exposure",
    description:
      "Gain valuable insights and broaden perspectives through exposure to national and international experiences and opportunities.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
  }
];

const Facilities = () => {
  return (
    <section className={styles.facilitiesSection}>
      <div className={styles.container}>
        <h2 className={styles.title} data-aos="zoom-in-up">Why Choose Our Facilities</h2>
        <p className={styles.subtitle} data-aos="zoom-in-up">
          Explore the exceptional amenities that make us a top choice for your educational journey.
        </p>
        <div className={styles.grid}>
          {facilities.map((facility, index) => (
            <div className={styles.card} key={index} data-aos="zoom-in-up">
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
      </div>
    </section>
  );
};

export default Facilities;
