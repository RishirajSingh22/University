import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Styles/Navbar.module.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src="https://i.ibb.co/tPz9tsRW/logosNew.jpg" alt="Logo" />
      </div>

      <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
        <ul className={styles.navigation} onClick={()=>setMenuOpen(!menuOpen)}>
          <li >
            <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''} style={{border:"none"}}>HOME</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ''}>ABOUT US</NavLink>
          </li>
          <li>
            <NavLink to="/courses" className={({ isActive }) => isActive ? styles.active : ''}>COURSES</NavLink>
          </li>
          <li>
            <NavLink to="/facilities" className={({ isActive }) => isActive ? styles.active : ''}>FACILITIES</NavLink>
          </li>
        </ul>
        <NavLink to="/contact" className={styles.applyBtn} onClick={()=>setMenuOpen(!menuOpen)}>CONTACT US</NavLink>
      </nav>

      <button className={styles.menuToggle} onClick={toggleMenu}>
        {menuOpen ? "✖" : "☰"}
      </button>
    </header>
  );
};

export default Navbar;
