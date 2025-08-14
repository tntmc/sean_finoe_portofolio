// react
import React, { useRef } from 'react'
import { useReactToPrint } from "react-to-print";
import emailjs from '@emailjs/browser'

// data

// styling
import './style/Contact.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// components
import BlurText from '../components/BlurText/BlurText'
import { BiSolidRightArrow } from "react-icons/bi";
import { HiOutlineHandRaised } from 'react-icons/hi2';
import { FaGithub, FaLinkedin, FaInstagram, FaIdCardAlt} from "react-icons/fa";
import { MdCardGiftcard, MdCardMembership, MdEmail, MdPhone} from 'react-icons/md';
import { IoMdGlobe } from 'react-icons/io';

//assets
// import LogoLight from '../assets/image/LogoLight.png'
import Profile1 from '../assets/image/Profile1.jpg'


function Contact({isDarkMode}) {

  const contentRef = useRef(null);
  const reactToPrintFn = useReactToPrint({ contentRef });


  // email
  const service_id = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const template_id = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const public_key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const form = useRef();

  const SendEmail = async (e) => {
    e.preventDefault();

     emailjs
      .sendForm(
        service_id,
        template_id,
        form.current,
        public_key
      )
      .then(
        () => {
          alert("Email terkirim!");
        },
        (error) => {
          console.error("Gagal mengirim:", error);
          alert("Gagal mengirim email.");
        }
      );
  };

  return (
    <>
      <section className={`${isDarkMode ? 'dark-mode': ''}`} id='Contact'>

        <div className='contact-title-container mb-4'>
          <BlurText
            text="Get Connected"
            delay={150}
            animateBy="words"
            direction="top"
            className={`h1 fw-bold text-uppercase Contact-Header ${isDarkMode ? 'text-light' : 'text-dark'}`}
          />
        </div>

        <main className='row mx-auto pt-4 contact-row' style={{width: '70%'}}>
          <div className='col-lg-6 mb-2'>

            <div className='card rounded-4 my-4' id='contact-card'>
                <div className='card-body' id='contact-card-body'>
                  <h1 className={`text-start pb-2 fw-bold ${isDarkMode ? 'text-light' : 'text-dark'}`}> <HiOutlineHandRaised size={30}/> Let's talk and discussion for project</h1>

                  <form ref={form} onSubmit={SendEmail}>
                    <div className="form-floating mb-3" >
                      <input name='name' type="text" className="form-control" id="floatingInputuser"  placeholder="yourname" required></input>
                      <label htmlFor="floatingInputuser">Your Name</label>
                    </div>

                    <div className="form-floating mb-3 ">
                      <input name='email' type="email" className="form-control" id="floatingInput"  placeholder="name@example.com" required></input>
                      <label htmlFor="floatingInput">Email address</label>
                    </div>

                    <div className="form-floating mb-3 ">
                      <textarea name='message' className="form-control" placeholder="Leave a comment here" id="floatingTextarea" required></textarea>
                      <label htmlFor="floatingTextarea">Comments</label>
                    </div>

                    <button type='submit' value="Send" className='btn mt-2 p-2' id='contact-submit'>Submit</button>
                  </form>

                </div>
              </div>

          </div>
          <div className='col-lg-6 mb-2'>

            <div className={`d-flex justify-content-between mb-4 mt-4 p-3 rounded-4 ${isDarkMode ? "bg-dark" : "bg-light"}`}>
              <h1 className={`h5 p-0 m-0 fw-bold mt-2 pe-2 ${isDarkMode ? "text-light" : "text-dark"}`}>Get my profile card</h1>
              <button type='button' className='btn p-2 rounded-4 button-saving text-light' onClick={reactToPrintFn}>
                Save Profile Card
              </button>
            </div>

            <div className={`card rounded-4 card-profile my-4 ${isDarkMode ? "bg-dark text-light" : "bg-light text-dark"}`} ref={contentRef} style={{height: ''}}>
              <div className='card-body d-flex m-0 p-0'>

                {/* corner card profile */}
                <div className='d-flex align-items-stretch rounded-start-4 corner-card-profile' style={{width: '5em', height: 'inherit'}}>

                </div>

                {/* card profile */}
                <div className='d-flex flex-column align-items-start justify-content-start' style={{width: '100%', height: '100%'}}>

                  {/* card header */}
                  <div className='d-flex align-items-start justify-content-start p-3' style={{width: '100%'}}>
                    <div className='rounded-circle avatar mt-1'>
                      <img src={Profile1} alt='profile' className=''/>
                    </div>
                    <div className='d-flex flex-column avatar-detail mt-1'>
                      <h1 className='h5 border-bottom border-dark-subtle pb-1'>Sean Finoe Rizqy</h1>
                      <h1 className='h5 fw-bold fst-italic pt-1'>Web Developer</h1>
                    </div>
                  </div>


                  {/* detail card */}
                  <div className='d-flex align-items-stretch p-3' style={{width: '100%', height: '100%'}}>
                    <ul className='d-flex flex-column list-unstyled gap-3 m-0 p-2 rounded-4 list-capsule'>
                      <li className='d-flex'>
                        <p style={{textDecoration: 'none', }}>
                          <span className={`text-light`}><MdEmail size={20}/></span>
                        </p>
                        <p className='m-0 p-0 fw-bold ps-2 contact-list-text'>finoesean@gmail.com</p>
                      </li>
                      <li className='d-flex'>
                        <p style={{textDecoration: 'none', color:'transparent'}}>
                          <span className={`text-light`}><IoMdGlobe size={20}/></span>
                        </p>
                        <p className='m-0 p-0 fw-bold ps-2 contact-list-text'>https://yournameapp.vercel.app</p>
                      </li>
                      <li className='d-flex'>
                        <p style={{textDecoration: 'none', color:'transparent'}}>
                          <span className={`text-light`}><MdPhone size={20}/></span>
                        </p>
                        <p className='m-0 p-0 fw-bold ps-2 contact-list-text'>+62 817-7003-0399</p>
                      </li>
                    </ul>
                  </div>

                  {/* label work */}
                  <div className='d-flex align-items-start justify-content-sm-between flex-sm-row flex-column p-3 border-top me-2 ms-2 footer-card-proflie' style={{width: '95%'}}>
                    <h1 className='h5 fw-bold'>Available For:</h1>
                    <ul className='d-flex list-unstyled gap-3 m-0 label-card-profile'>
                      <li>
                        <p className='text-white' style={{textDecoration: 'none', marginBottom: '0em'}}>Web Design</p>
                      </li>
                      <li>
                        <p className='text-white' style={{textDecoration: 'none', marginBottom: '0em'}}>Web Programming</p>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>



          </div>
        </main>


      </section>
    </>
  )
}

export default Contact
