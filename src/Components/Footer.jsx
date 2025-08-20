import React from 'react'
import { IoIosCall } from "react-icons/io";
import { MdAttachEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { CiGlobe } from "react-icons/ci";
const Footer = () => {
  return (
    <div className='d-flex justify-content-center mt-5 FooterDiv'>
      <div className='container p-3 row d-flex justify-content-center'>
        <div className='col-lg-3 p-2'>
          <h4>YUMMY <span style={{color:"red"}}>FOOD</span></h4>
          <p className='pt-3'>The company is registered with the Mumbai Registrar Office and is currently active. Specific details about its product lines or leadership are not publicly available.</p>
        </div>

        <div className='col-lg-3 p-2'>
          <h4>PRODUCT</h4>
          <p style={{fontWeight:700}} className='pt-3'>FOOD APP</p>
        </div>

         <div className='col-lg-3 p-2'>
          <h4>USEFULL - LINK</h4>
          <p className='pt-3'><FaInstagram /> INSTAGARAM PAGE</p>
          <p><CiGlobe /> WEBSITE LINK</p>
          <p><MdAttachEmail />  foodDelev997PVT@gmail.com</p>
        </div>

        <div className='col-lg-3 p-2'>
          <h4>CONTACT</h4>
          <p className='pt-3'><FaLocationDot /> New-York,NY10026</p>
          <p><MdAttachEmail /> INFO@gmail.com</p>
          <p><IoIosCall /> 01-468965</p>
           <p>01-468965</p>
        </div>
      </div>
    </div>
  )
}

export default Footer