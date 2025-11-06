import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from "./Components/Layout/Navbar";
import Footer from "./Components/Layout/Footer";
import Loader from "./Components/Layout/Loader";

import Home from "./Pages/HomePage";
import Contactus from "./Components/PageComponents/ContactComponents/contact";
import AboutPage from "./Pages/AboutPage";
import FacilityPage from "./Pages/FacilityPage";
import CoursesPage from "./Pages/CoursesPage";

import AOS from "aos";
import "aos/dist/aos.css";
import "animate.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from "./Components/Layout/ScrollTop";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <BrowserRouter>
    <ScrollToTop/>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/facilities" element={<FacilityPage />} />
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
