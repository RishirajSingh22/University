// src/Components/Layout/Loader.jsx
import React from 'react';
import styles from './Styles/Loader.module.css';

const Loader = () => {
  return (
    <div className={styles.loaderWrapper}>
      <div className={styles.spinner}></div>
    </div>
  );
};

export default Loader;
