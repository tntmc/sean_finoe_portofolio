//react
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

// styling
import './style/Footer.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'

// components
import { FaGithub, FaLinkedin, FaInstagram} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
// import { FaYoutube } from "react-icons/fa";
// import { FaTiktok } from "react-icons/fa";
// import { IoLogoWhatsapp } from "react-icons/io";
// import { FaMapMarkerAlt } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import WhatsApp from './Whatsapp'
import FadeContent from './FadeContent/FadeContent'

// assets

function Footer({isDarkMode}) {

  const Navigate = useNavigate();

  return (
    <>
      <div className={`footer-container ${isDarkMode ? 'dark-mode' : ''}`} style={{width: '100%'}}>

        <footer className={`text-center text-lg-start mx-auto ${isDarkMode ? 'dark-mode' : ''}`} style={{width: '70%'}}>

          <FadeContent blur={true} duration={1500} easing='ease-out' initialOpacity={0}>
            <div className="card mb-4 footer-card-banner" id='' >
              <div className='card-body'>
                <main className='row d-flex'>
                  <div className='col-md-12 d-flex flex-column text-center justify-content-center align-items-center' id=''>
                    <h1 className={`fw-bold text-uppercase m-3 footer-card-banner-title ${isDarkMode ? 'text-light' : 'text-dark'}`}>Interested? Come develop your ideas with me. </h1>
                    <a href='mailto:finoesean@gmail.com' className={`fw-bold btn btn-lg rounded-pill ${isDarkMode ? "btn-outline-light" : "btn-outline-dark"} p-2 m-3`} style={{fontSize: '1em', width: '10em'}}>Contact Me <IoArrowForward size={15}/></a>
                  </div>
                </main>
              </div>
            </div>
          </FadeContent>

          <div className={`border-top ${isDarkMode ? 'border-light' : 'border-dark'} mx-auto copyright-footer`} >
            <div className={`d-flex text-start justify-content-between ${isDarkMode ? 'text-light' : 'text-dark'} p-3 g-0 w-100 copyright`}>
              <p> &copy; {new Date(). getFullYear()} Copyright
                <span className={`fw-bold ms-1 ${isDarkMode ? 'text-light' : 'text-dark'}`}>Sean Finoe. </span>
                <span className={`fw-bold ms-1 ${isDarkMode ? 'text-light' : 'text-dark'}`}>All Right Reserve</span>
              </p>

              <ul className='d-flex list-unstyled gap-3 m-0'>
                <li>
                  <a href="https://github.com/tntmc" style={{textDecoration: 'none', color:'transparent'}}><span className={`${isDarkMode ? "text-light" : "text-dark"}`}><FaGithub/></span>.</a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/sean-finoe-285ab81b5/" style={{textDecoration: 'none', color:'transparent'}}><span className={`${isDarkMode ? "text-light" : "text-dark"}`}><FaLinkedin/></span>.</a>
                </li>
                <li>
                  <a href="https://www.instagram.com/seanfinoe/" style={{textDecoration: 'none', color:'transparent'}}><span className={`${isDarkMode ? "text-light" : "text-dark"}`}><FaInstagram/></span>.</a>
                </li>
                <li>
                  <a href="mailto:finoesean@gmail.com" style={{textDecoration: 'none', color:'transparent'}}><span className={`${isDarkMode ? "text-light" : "text-dark"}`}><MdEmail/></span>.</a>
                </li>
                <li>
                  <WhatsApp isDarkMode={isDarkMode}
                     phoneNumber="6281770030399"
                     message="Hello Sean, "
                  />
                </li>
              </ul>
            </div>
          </div>

        </footer>
      </div>
    </>
  )
}

export default Footer
