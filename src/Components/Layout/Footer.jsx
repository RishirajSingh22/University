import React from "react";
import style from "../Layout/Styles/Footer.module.css";
import { FiFacebook } from "react-icons/fi";

import { FaInstagram } from "react-icons/fa";

import { FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

import { MdOutlineEmail } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";
import { HiOutlineMail } from "react-icons/hi";

const Footer = () => {
  return (
    <>
      <section className={style.footerSection} data-aos="zoom-in-up">
        <div className="container" >
          <div className="row pt-5 ">
            <div className="col-md-3 p-4">
              <div className={`${style.logodiv}`} data-aos="zoom-in-up">
                <img
                  src="https://i.ibb.co/ycF81q3Y/BBCN-logo.png"
                  alt="Logo"
                  className={style.logo}
                />
              </div>
            </div>
            <div className="col-md-6 p-4 ">
            <div className={`${style.footContent} `} >
              <h5 className={`${style.footerHeading}`}>Get In Touch</h5>

              <div>
                <ul className={`p-0 m-0 ${style.contactDetails}`}>
                  <li>
                    <a
                      href="https://maps.google.com/?q=37.7749,-122.4194"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="location-button"
                    >
                      <FaLocationDot className={style.icon} />At/Po: Dhodra, Via: Umerkote, Dist: Nabarangpur, Odisha, Pin: 764073
                    </a>
                  </li>
                  <li>
                    <a href="tel:+91 7008961520" className="call-button" style={{gap:"0px"}}>
                      <IoMdCall className={`${style.icon} ${style.mobileIcon}`} />7008961520
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:bbchhatois.con@gmail.com"
                      className="email-button"
                    >
                     <HiOutlineMail size={24} color="white" />

                      <span className="pt-1" >
                     
                        bbchhatois.con@gmail.com
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            </div>
            <div className="col-md-3 p-4 " data-aos="zoom-in-up">
              <h5 className={`${style.ContactHeading}`} >Follow us</h5>
              <div className={style.socialIcons}>
              
                <a href="https://www.instagram.com/bb_chhatoi_nursing_college?igsh=aGtydnk3bzhycHJw
" target="_blank" rel="noopener noreferrer">
                  <FaInstagram className={style.faicon} data-aos="zoom-in-up"/>
                </a>
                <a href="https://www.facebook.com/groups/8637741966266115/?ref=share&mibextid=KtfwRi" target="_blank" rel="noopener noreferrer">
                  <FiFacebook className={style.faicon} data-aos="zoom-in-up"/>
                </a>
              </div>
            </div>
          </div>

          <div
            className="row pt-4 "
            style={{
              borderStyle: " dotted",
              borderTopStyle: "dotted",
              borderBottomStyle: "dotted",
              borderRight: "none",
              borderLeft: "none",
              borderTopWidth: "1px",
              borderBottomWidth: "1px",
              borderColor: "#fff",
              borderRight: "0",
              borderLeft: "0",
            }}
          >
            <div className="col-md-4 p-4 ">
              <h5 className={`${style.footerHeading}`}>About us</h5>
              <p> B.B. CHHATOI SCHOOL & COLLEGE OF NURSING</p>
              <p>“UNDER MOON LIGHT CHARITABLE TRUST”</p>
            </div>
            <div className="col-md-4 p-4">
              <h5 className={`${style.footerHeading}`}>Useful links</h5>
              <div>
                <ul className={`m-0 p-0 ${style.navLiks}`}>
                  <li>
                    <Link to={"/"}>
                      {" "}
                      <IoIosArrowRoundForward />Home
                    </Link>
                  </li>
                  <li>
                    <Link to={"/about"}>
                      <IoIosArrowRoundForward />
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to={"/courses"}>
                      <IoIosArrowRoundForward />
                      Courses
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-4 p-4">
              <h5 className={`${style.footerHeading}`}> Our Support</h5>
              <div>
                <ul className={`m-0 p-0 ${style.navLiks}`}>
                  <li>
                    <Link to={"/facilities"}>
                      {" "}
                      <IoIosArrowRoundForward />Facilities
                    </Link>
                  </li>
                  <li>
                    <Link to={"/contact"}>
                      <IoIosArrowRoundForward />
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link to={"/about"}>
                      <IoIosArrowRoundForward className="fs-4" />
                      About Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
           
          </div>
          <div className="text-center py-3 ">
          

            <p className="w-70 m-auto">
              Copyright &copy; 2024 B.B. Chhatoi School & College of Nursing.
              All Rights Reserved Maintain By SolvionTech Pvt. Ltd.
            </p>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
