import React from 'react'
import { IoLogoWhatsapp } from "react-icons/io";

import '../theme/DarkMode.css'
import '../theme/LightMode.css'

const Whatsapp = ({isDarkMode, phoneNumber, message}) => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" style={{textDecoration: 'none', color:'transparent', border: 'none'}}>

      <span className={`${isDarkMode ? 'text-light' : 'text-dark'} `}>
        <IoLogoWhatsapp/>
      </span>
      .
    </a>
  )
}


export default Whatsapp
