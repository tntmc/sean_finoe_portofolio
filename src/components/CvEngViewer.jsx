// react
import React from 'react';

//styling
import 'bootstrap/dist/css/bootstrap.min.css'
import './style/CV.css'

function CvEngViewer() {
  return (
    <>
      <section className="" id='Preview'>
        <iframe
          className='iframe-preview'
          src="/Sean_Finoe_CV_eng.pdf"
          title="English Resume"
          style={{ border: '1px solid #ccc' }}
        />
      </section>
    </>
  );
}

export default CvEngViewer;
