import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaGlobe, FaMapMarkerAlt } from "react-icons/fa";
import { PiPhoneCallFill } from "react-icons/pi";
import style from "../ContactComponents/contact.module.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Contactus() {
  const form = useRef();

 const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      'service_7m23ual',          
      'template_au3ez7d',         
      form.current,        
      '08uhOTRw-nAO5wFmr'         
    )
    .then((result) => {
      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
      form.current.reset(); 
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    });
};


  return (
    <>
      <div className="container-fluid">
        <div className={style.pageHeading}>
          <div className={style.pageHeadingContent}>
            <h2 className={style.facilityHeading} data-aos="zoom-in-up">Contact</h2>
            <p className={style.breadcrumbText} data-aos="zoom-in-up">HOME - Contact</p>
          </div>
        </div>
      </div>

      <section className={style.contactSection}>
        <div className="container-fluid">
          <div className={`row pt-5 ps-5 pe-5 ${style.ContactBoxMobile}`}>
            <div className={`col-sm-6 ${style.contactContentBox}`}>
              <div className={style.contactTextHeadingText}>
                <h3 data-aos="zoom-in-up">CONTACT US</h3>
                <p data-aos="zoom-in-up">Get in Touch and Explore.</p>
              </div>

              {/* Contact Info Icons */}
              <div className={`row mt-5 pe-4 ${style.contacitIcon2Row}`}>
                <div className="col-sm-6 d-flex justify-content-around" data-aos="zoom-in-up">
                  <div className={`col-sm-4 ${style.iconSettle}`}>
                    <div className={style.ContacticonBox}><FaGlobe /></div>
                  </div>
                  <div className={`col-sm-8 ${style.contatcCardContent}`}>
                    <h4>Have Queries?</h4>
                    <p>Contact for queries</p>
                  </div>
                </div>
                <div className="col-sm-6 d-flex justify-content-around" data-aos="zoom-in-up">
                  <div className={`col-sm-4 ${style.iconSettle}`}>
                    <div className={style.ContacticonBox}><PiPhoneCallFill /></div>
                  </div>
                  <div className={`col-sm-8 ${style.contatcCardContent}`}>
                    <h4>Mobile Number</h4>
                    <p>7008961520</p>
                  </div>
                </div>
              </div>

              <div className={`row mt-5 pe-4 ${style.contacitIcon2Row}`}>
                <div className="col-sm-6 d-flex justify-content-around" data-aos="zoom-in-up">
                  <div className={`col-sm-4 ${style.iconSettle}`}>
                    <div className={style.ContacticonBox}><FaMapMarkerAlt /></div>
                  </div>
                  <div className={`col-sm-8 ${style.contatcCardContent}`}>
                    <h4>Our Location</h4>
                    <p>At/Po: Dhodra, Via: Umerkote, Dist: Nabarangpur, Odisha, Pin: 764073</p>
                  </div>
                </div>
                <div className="col-sm-6 d-flex justify-content-around" data-aos="zoom-in-up">
                  <div className={`col-sm-4 ${style.iconSettle}`}>
                    <div className={style.ContacticonBox}><FaEnvelope /></div>
                  </div>
                  <div className={`col-sm-8 ${style.contatcCardContent}`}>
                    <h4>Contact Support</h4>
                    <p>Contact for any support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-sm-6" data-aos="zoom-in-up">
              <div className={style.ContactFormBox}>
                <form ref={form} onSubmit={sendEmail}>
                  <div className="row pb-3">
                    <div className="col-sm-6" data-aos="zoom-in-up">
                      <label htmlFor="">Name</label>
                      <input type="text" name="user_name" className={`form-control ${style.contactFormInput}`} placeholder="Enter name" required />
                    </div>
                    <div className="col-sm-6" data-aos="zoom-in-up">
                      <label htmlFor="">Email</label>
                      <input type="email" name="user_email" className={`form-control ${style.contactFormInput}`} placeholder="your@gmail.com" required />
                    </div>
                  </div>

                  <div className="row pt-2 pb-4">
                    <div className="col-sm-12" data-aos="zoom-in-up">
                      <label htmlFor="">Course</label>
                      <input type="text" name="course" className={`form-control ${style.contactFormInput}`} placeholder="Enter course name" required />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-sm-12" data-aos="zoom-in-up">
                      <label htmlFor="">Additional Message</label>
                      <textarea name="message" className={`form-control ${style.contactFormInput}`} placeholder="Please write any note here" required />
                    </div>
                  </div>

                  <button type="submit" className={style.ContactFormSendBtn} data-aos="zoom-in-up">Send</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contactus;
