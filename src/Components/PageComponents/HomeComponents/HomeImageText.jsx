
import React from 'react';
import styles from './Styles/HomeImageText.module.css';

const HomeImageText = () => {
  return (
    <div className={styles.section}>
      <div className={styles.imageContainer} data-aos="zoom-in-left">
        <img src="https://i.ibb.co/bj3rRNQQ/1209535.jpg" alt="Section Visual" />
      </div>
      <div className={`${styles.textContainer}`} data-aos="zoom-in-right">
        <h2>B.B. CHHATOI SCHOOL & COLLEGE OF NURSING</h2>
        <p>
         Approved by H & FW Department Govt. of Odisha, Odisha Nursing Council, Indian Nursing Council,  Affiliated to Berhampur University & Odisha University of Health Sciences(OUHS).  BBCN is a leading Medical and Allied Health Sciences Institute of south-western of Odisha, was established in the year 2011 at DHODRA,Nabarangpur, Odisha. BBC aims at creating the next generation medical personnel, nurses and other health care professionals, as well as providing quality education. </p>
        <h4 className={styles.Late}>LATE SHRI BHRAMARBAR CHHATOI <span className={styles.founder}>(FOUNDER)</span> </h4>
        <a href='/contact'><button className={styles.enquieryBTN}>ENQUIERY NOW →</button></a>
      </div>
    </div>
  );
};

export default HomeImageText;
