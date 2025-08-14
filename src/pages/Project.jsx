// react
import React from 'react'

// data
import AllProject from '../data/AllProject';
import InternProject from '../data/InternProject';
import BootcampProject from '../data/BootcampProject'

// styling
import './style/Project.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// components
import BlurText from '../components/BlurText/BlurText'
import { BiSolidRightArrow } from "react-icons/bi";
import { FaGithub } from 'react-icons/fa';
import FadeContent from '../components/FadeContent/FadeContent';

//assets
// import digitalStore from '../assets/image/digitalStore.jpg'
// import WebDevices from '../assets/image/Webdevices.gif'
// import workOffice from '../assets/image/workOffice.jpg'

function Project({isDarkMode}) {

  return (
    <>
      <section className={`${isDarkMode ? 'dark-mode': ''}`} id='Project'>

        <div className='project-title-container mb-4'>
          <BlurText
            text="My Project"
            delay={150}
            animateBy="words"
            direction="top"
            className={`h1 fw-bold text-uppercase Project-Header ${isDarkMode ? 'text-light' : 'text-dark'}`}
          />
        </div>


        <main className='row mx-auto pt-2 pb-2 mt-2 project-row' style={{width: '75%'}}>
          <nav className={`nav nav-tabs m-2 p-1 mx-auto justify-content-center project-tabs ${isDarkMode ? 'tabsdark' : 'tabslight'}`} id="nav-tab" role="tablist">
            <a className="nav-link active" id="nav-all-project-tab" data-bs-toggle="tab" href="#nav-all" role="tab" aria-controls="nav-all" aria-selected="true">All</a>
            <a className="nav-link" id="nav-intern-project-tab" data-bs-toggle="tab" href="#nav-intern" role="tab" aria-controls="nav-intern" aria-selected="false">Intern</a>
            <a className="nav-link" id="nav-intern-bootcamp-tab" data-bs-toggle="tab" href="#nav-bootcamp" role="tab" aria-controls="nav-bootcamp" aria-selected="false">Bootcamp</a>
          </nav>

          <FadeContent ration={1500} easing='ease-out' initialOpacity={0}>

            <div className="col-12 tab-content pt-4" id="nav-tabContent">
              <div className="tab-pane fade show active" id="nav-all" role="tabpanel" aria-labelledby="nav-all-tab">
                <div className='row mx-auto mb-4 mt-4' style={{width: 'auto'}}>

                    {AllProject.map((Project) => (
                      <div key={Project.id} className='col-lg-4 col-md-6'>
                        <div className={`card m-1 border-0 ${isDarkMode ? "bg-dark text-light" : "bg-light text-dark"} rounded-3 project-card`}>
                          <div className='card-body'>

                            <img src={Project.image} className='img-fluid rounded-2 mb-4 img-project' alt='project'/>

                            <h1 className='h5 fw-bold mb-2'>{Project.title}</h1>
                            <p className='mb-2'>{Project.desc}</p>
                          </div>

                            {Project.label.map((newLabel, index) => {
                              const labels = [newLabel.text1, newLabel.text2, newLabel.text3, newLabel.text4].filter(Boolean);

                              return (
                                <div key={index} className='card-footer border-0 p-2 overflow-sm-scroll'>
                                  <ul className='list-unstyled d-flex flex-row gap-2 overlfow-x-auto'>

                                    {labels.map((labelpills, i)=> (
                                      <li key={i} className={`p-2 rounded-5 label-capsule ${isDarkMode ? "text-light" : "text-dark"}`}>
                                        {labelpills}
                                      </li>
                                    ))}

                                  </ul>

                                  {/* <a href='' type='button' className={`btn ${isDarkMode ? "btn-light" : "btn-dark"} p-2 mb-2 w-100 border-0 rounded-2 d-flex gap-2 justify-content-center align-items-baseline`}> <FaGithub/>Github Repo</a> */}
                                </div>
                              );
                            })}

                        </div>
                      </div>
                    ))}

                </div>
              </div>

              {/* intern */}
              <div className="tab-pane fade show" id="nav-intern" role="tabpanel" aria-labelledby="nav-intern-tab">
                <div className='row mx-auto mb-4 mt-4' style={{width: 'auto'}}>

                    {InternProject.map((Intern) => (
                      <div key={Intern.id} className='col-lg-4 col-md-6'>
                        <div className={`card m-1 border-0 ${isDarkMode ? "bg-dark text-light" : "bg-light text-dark"} rounded-3 project-card`}>
                          <div className='card-body'>

                            <img src={Intern.image} className='img-fluid rounded-2 mb-4 img-project' alt='project'/>

                            <h1 className='h5 fw-bold mb-2'>{Intern.title}</h1>
                            <p className='mb-2'>{Intern.desc}</p>
                          </div>

                            {Intern.label.map((newIntern, index) => {
                              const labels = [newIntern.text1, newIntern.text2, newIntern.text3, newIntern.text4].filter(Boolean);

                              return (
                                <div key={index} className='card-footer border-0 p-2'>
                                  <ul className='list-unstyled d-flex flex-row gap-2'>

                                    {labels.map((labelpills, i)=> (
                                      <li key={i} className={`p-2 rounded-5 label-capsule ${isDarkMode ? "text-light" : "text-dark"}`}>
                                        {labelpills}
                                      </li>
                                    ))}

                                  </ul>

                                  {/* <a href='' type='button' className={`btn ${isDarkMode ? "btn-light" : "btn-dark"} p-2 mb-2 w-100 border-0 rounded-2 d-flex gap-2 justify-content-center align-items-baseline`}> <FaGithub/>Github Repo</a> */}
                                </div>
                              );
                            })}

                        </div>
                      </div>
                    ))}

                </div>
              </div>

              {/* bootcamp */}
              <div className="tab-pane fade show" id="nav-bootcamp" role="tabpanel" aria-labelledby="nav-bootcamp-tab">
                <div className='row mx-auto mb-4 mt-4' style={{width: 'auto'}}>

                    {BootcampProject.map((Bootcamp) => (
                      <div key={Bootcamp.id} className='col-lg-4 col-md-6'>
                        <div className={`card m-1 border-0 ${isDarkMode ? "bg-dark text-light" : "bg-light text-dark"} rounded-3 project-card`}>
                          <div className='card-body'>

                            <img src={Bootcamp.image} className='img-fluid rounded-2 mb-4 img-project' alt='project'/>

                            <h1 className='h5 fw-bold mb-2'>{Bootcamp.title}</h1>
                            <p className='mb-2'>{Bootcamp.desc}</p>
                          </div>

                            {Bootcamp.label.map((newBootcamp, index) => {
                              const labels = [newBootcamp.text1, newBootcamp.text2, newBootcamp.text3, newBootcamp.text4].filter(Boolean);

                              return (
                                <div key={index} className='card-footer border-0 p-2'>
                                  <ul className='list-unstyled d-flex flex-row gap-2'>

                                    {labels.map((labelpills, i)=> (
                                      <li key={i} className={`p-2 rounded-5 label-capsule ${isDarkMode ? "text-light" : "text-dark"}`}>
                                        {labelpills}
                                      </li>
                                    ))}

                                  </ul>

                                  {/* <a href='' type='button' className={`btn ${isDarkMode ? "btn-light" : "btn-dark"} p-2 mb-2 w-100 border-0 rounded-2 d-flex gap-2 justify-content-center align-items-baseline`}> <FaGithub/>Github Repo</a> */}
                                </div>
                              );
                            })}

                        </div>
                      </div>
                    ))}

                </div>
              </div>

            </div>
          </FadeContent>
        </main>

      </section>
    </>
  )
}

export default Project
