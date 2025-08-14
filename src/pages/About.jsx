// react
import React from 'react'

// data

// styling
import './style/About.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// components
import BlurText from '../components/BlurText/BlurText'
import { BiSolidRightArrow } from "react-icons/bi";

//assets
// import LogoLight from '../assets/image/LogoLight.png'
import Profile3 from '../assets/image/Profile3.jpg'


function About({isDarkMode}) {

  return (
    <>
      <section className={`${isDarkMode ? 'dark-mode': ''}`} id='About'>

        <div className='about-title-container mb-4'>
          <BlurText
            text="About Me"
            delay={150}
            animateBy="words"
            direction="top"
            className={`h1 fw-bold text-uppercase About-Header ${isDarkMode ? 'text-light' : 'text-dark'}`}
          />

          {/* <BlurText
            text="Tempfly provide digital products for everyone"
            delay={300}
            animateBy="words"
            direction="top"
            className={`h5 About-subHeader pb-1 ${isDarkMode ? 'text-light' : 'text-dark'}`}
          /> */}
        </div>

        <main className='row mx-auto pt-4 pb-4 about-row' style={{width: '70%'}}>
          <div className='col-lg-12 mb-2'>
            <div className='card about-card'>
              <div className='card-body d-flex gap-4 flex-lg-row flex-column justify-content-center align-items-center m-0 p-0'>
                <img src={Profile3} alt='my-photo' className='img-fluid rounded-4 g-0 '/>

                <div className={`about-card-text ${isDarkMode ? 'text-light' : 'text-dark'}`} style={{width: '60%'}}>
                  <h2 className={`h5 fst-italic ${isDarkMode ? 'text-white' : 'text-black'}`}>Introduction</h2>

                  <p>Hello! Im Sean Finoe Rizqy, a Full Stack Developer based in Indonesia
                    with some expertise in the field of networking and operating systems like Debian, Cisco, and Mikrotik.
                    As A Full Stack Developer, i prioritize that the web I build performs well in terms of system and responsive user interface.
                  </p>

                  <p>
                   Choosing the right technology stack for development is my go-to for building a website.
                   However, React for an interactive front-end and powerful back-end like Laravel, is my top choice.
                   For fast and efficient development.
                  </p>

                  <p>
                   Apart from what is the main technology in my web development.
                   I have experience in Python and building applications in Python
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='col-lg-12 mb-2'>
            <div className='card about-card'>
              <div className='card-body d-flex gap-4 flex-lg-row flex-column justify-content-center align-items-center m-0 p-0'>


              </div>
            </div>
          </div>
        </main>

      </section>
    </>
  )
}

export default About
