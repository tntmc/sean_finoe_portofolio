// react
import React, { useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

// styling
import './style/Navbar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// theme
import '../theme/LightMode.css';
import '../theme/DarkMode.css';

// components
import { RiMenu3Line } from 'react-icons/ri';
import { IoSunnySharp, IoMoonSharp } from "react-icons/io5";

// assets
// import LogoLight from '../assets/image/LogoLight.png'
// import LogoDark from '../assets/image/LogoDark.png'

function Navbar({ isDarkMode, toggleDarkMode }) {
  const Navigate = useNavigate();

  // state for navbar scroll
  const [Navscroll, setNavScroll] = useState(false);
  const handleScroll = () => {
    if (window.scrollY >= 15) setNavScroll(true);
    else setNavScroll(false);
  };

  window.addEventListener('scroll', handleScroll);

  // state for clicked nav item
  const [navClicked, setNavClicked] = useState('');

  const navClickedTrigger = (linkName) => {
    setNavClicked(linkName);
  };

  return (
    <section id='navbar'>
      <nav className={`z-4 navbar fixed-top navbar-expand-lg mx-auto mt-2 ${Navscroll ? 'navbar-scroll' : 'navbar'} ${isDarkMode ? 'dark-mode' : ''}`} style={{ width: '60%' }}>
        <div className='container-fluid'>
          <a className='navbar-brand' to='/' id='logo'>
            {/* <img src={`${isDarkMode ? LogoDark : LogoLight}`} alt="logo" className='img-fluid' style={{ width: '2.25em', height: '2.25em', marginInline: '0.15em'}} /> */}
            <span className={`h5 text-uppercase ${isDarkMode ? 'text-light' : 'text-dark'}`} id="initial-name">SF</span>
          </a>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation" id='toggle-button'>
            <RiMenu3Line />
          </button>

          <div className="collapse navbar-collapse nav justify-content-center" id="navbarNavAltMarkup">
            <ul className={`navbar-nav `}>

              <li className='nav-item'><a className={`nav-link ${navClicked === 'home' ? 'active' : ''}`} onClick={() => navClickedTrigger('home')} href='#Home'>Home</a></li>
              <li className='nav-item'><a className={`nav-link ${navClicked === 'about' ? 'active' : ''}`} onClick={() => navClickedTrigger('about')} href="#About">About Me</a></li>
              <li className='nav-item'><a className={`nav-link ${navClicked === 'project' ? 'active' : ''}`} onClick={() => navClickedTrigger('project')} href="#Project">Project</a></li>
              <li className="nav-item"><a className={`nav-link ${navClicked === 'contact' ? 'active' : ''}`} onClick={() => navClickedTrigger('contact')} href="#Contact">Contact</a></li>

              {/* toggle mode */}
              <li className='nav-item'>
                <div className={`d-flex align-items-center d-lg-none d-lg-block toggle-responsive ${isDarkMode ? 'dark-mode' : ''} rounded-4`}>
                  {isDarkMode ? <IoMoonSharp className="me-2 ms-1 text-light" /> : <IoSunnySharp className="me-2 ms-1 text-dark" />}
                  <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" role="switch" id="darkModeSwitchResponsive" checked={isDarkMode} onChange={toggleDarkMode} aria-label='switch'/>
                    <label className="form-check-label d-none" htmlFor="darkModeSwitchResponsive">switch</label>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* toggle mode responsive */}
          <div className={`d-flex align-items-center ${isDarkMode ? 'dark-mode' : ''} rounded-4 mode-button`}>
            {isDarkMode ? <IoMoonSharp className="me-2 ms-1 mb-1 text-light" /> : <IoSunnySharp className="me-2 ms-1 mb-1 text-dark" />}
            <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" role="switch" id="darkModeSwitch" checked={isDarkMode} onChange={toggleDarkMode} aria-label='switch'/>
              <label className="form-check-label d-none" htmlFor="darkModeSwitch">switch</label>
            </div>
          </div>

        </div>
      </nav>
    </section>
  );
}

export default Navbar;
