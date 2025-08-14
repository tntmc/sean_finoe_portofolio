// react
import React , {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom';

// data
import Marquee from './data/Marquee';

// styling
import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// // theme
// import './theme/LightMode.css';
// import './theme/DarkMode.css';

// components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RotatingText from './components/RotatingText/RotatingText';
import { IoArrowForward } from 'react-icons/io5';
import { HiOutlineHandRaised } from "react-icons/hi2";
import FadeContent from './components/FadeContent/FadeContent';


//assets

// pages
import About from './pages/About';
import Project from './pages/Project';
import Contact from './pages/Contact';


function Home() {

  const Navigate = useNavigate();

  const goToCvInd = () => {
    Navigate('/CvInd')
  }

  const goToCvEng = () => {
    Navigate('/CvEng')
  }

  const [Containerscroll, setContainerScroll] = useState(false);

    const HandleScroll = () => {
      if (window.scrollY >= 15) {
        setContainerScroll(true)
      } else {
        setContainerScroll(false)
      }
    }

    window.addEventListener('scroll', HandleScroll)

  // function darkMode
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
    document.body.classList.toggle('dark-mode', !isDarkMode);

    // Simpan preferensi dark mode ke localStorage
    localStorage.setItem('darkMode', !isDarkMode);
  };

  // Cek preferensi dark mode saat komponen pertama kali dimuat
  useEffect(() => {
    const darkModePreference = localStorage.getItem('darkMode');
    if (darkModePreference === 'true') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    } else {
      setIsDarkMode(false);
      document.body.classList.remove('dark-mode');
    }
  }, []);



  return (
   <>
    <div data-bs-spy="scroll" data-bs-target="#navbar" data-bs-root-margin="0px 0px -40%" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex="0">
      <FadeContent ration={1500} easing='ease-out' initialOpacity={0}>
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}/>
      </FadeContent>

      <section className={`${Containerscroll ? 'Home-scroll': ''} ${isDarkMode ? 'dark-mode': ''}`} id='Home'>
        <main className='d-flex align-items-center justify-content-center main-hero'>
          <div className='hero-container'>
            <div className='hero-container-body'>

              <h5 className={`mb-2 hero-CTA d-flex`}>
                <HiOutlineHandRaised size={20}/> Hello, Im Sean Finoe
              </h5>

              <span className='d-flex align-items-start justify-content-start mb-2' id='hero-header'>
                <h1 className={`text-uppercase fw-bold ${isDarkMode ? 'text-light' : 'text-dark'}`}>
                  Let's

                  <RotatingText
                  texts={['Brings', 'Create']}
                  mainClassName={`h1 overflow-hidden rounded-start-3 text-uppercase fw-bold ms-2 me-2 ps-2 pe-2 rotating-text`}
                  staggerFrom={"last"}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden d-inline-block text-nowrap"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={5000}
                />

                  Your ideas as a real work with me
                </h1>
              </span>

              {/* <h5 className={`text-start mb-4`} id='hero-subheader'>
                Visit or check all digital product that we have for your needs from this website
              </h5> */}

              <span className='d-flex gap-4 ms-3 me-3 mt-3 mb-m-3 align-items-md-start align-items-center justify-content-md-start justify-content-center hero-button-container'>
                <button data-bs-toggle="modal" data-bs-target="#CVModal" role='button' className={`d-flex justify-content-center align-items-center btn rounded-3 fill`}>My resume <IoArrowForward size={20}/> </button>
                <a href='#Project' role='button' className={`d-flex justify-content-center align-items-center btn rounded-3 outline`}>Project <IoArrowForward size={20}/> </a>
              </span>
            </div>
          </div>

          <div className="modal fade" id="CVModal" tabIndex="-1" aria-labelledby="#exampleModalLabel" aria-hidden="true">
            <div className='modal-dialog'>
              <div className={`modal-content border-0 ${isDarkMode ? "bg-dark" : "bg-light"}`}>
                <div className='modal-header d-flex justify-content-between border-0'>
                  <h1 className={`modal-title fs-5 ${isDarkMode ? "text-light" : "text-dark"}`}  id="exampleModalLabel">My Available Resume</h1>
                  <button type='button' className={`btn ${isDarkMode ? "btn-outline-light" : "btn-outline-dark"}`} data-bs-dismiss='modal' aria-label='Close'>Close</button>
                </div>
                <div className='modal-body'>
                  <a href='' onClick={goToCvInd} role='button' className={`d-flex justify-content-center align-items-center btn rounded-3 mb-2 w-100 cv-button`}>Resume Indonesia </a>
                  <a href='' onClick={goToCvEng} role='button' className={`d-flex justify-content-center align-items-center btn rounded-3 mb-2 w-100 cv-button`}>English Resume </a>
                </div>
              </div>
            </div>
          </div>

        </main>

        <div className='d-flex justify-content-center align-items-center animate-marquee'>
          <div className='d-flex position-absolute marquee' style={{}}>
            <ul className='d-flex flex-row list-unstyled gap-4 m-2 p-2 marquee-content w-75'>

              {Marquee.map((newMarquee => (
                <li key={newMarquee.id} className='d-flex flex-column justify-content-center align-items-center '>
                  <div className='container-img-marquee'>
                    <div className='img-marquee d-flex'>
                      <img src={newMarquee.image} alt='profile' className=''/>
                    </div>
                  </div>

                  {/* <h2 className='fw-bold mt-2'>{newMarquee.title}</h2> */}
                </li>
              )))}

              {Marquee.map((hiddenMarquee => (
                <li key={hiddenMarquee.id} className='d-flex flex-column justify-content-center align-items-center ' aria-hidden="true">
                  <div className='container-img-marquee'>
                    <div className='img-marquee d-flex'>
                      <img src={hiddenMarquee.image} alt='profile' className=''/>
                    </div>
                  </div>

                  {/* <h2 className='fw-bold mt-2'>{newMarquee.title}</h2> */}
                </li>
              )))}

            </ul>
          </div>
        </div>

      </section>

      <About isDarkMode={isDarkMode}/>
      <Project isDarkMode={isDarkMode}/>
      <Contact isDarkMode={isDarkMode}/>
      <Footer isDarkMode={isDarkMode}/>
    </div>
   </>
  )
}

export default Home
