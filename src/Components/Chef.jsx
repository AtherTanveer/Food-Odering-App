import React from 'react'
import { chef } from '../assets/assets'
import { LuChefHat } from "react-icons/lu";

const Chef = () => {
  return (
    <>
    <div className='container text-center mt-5'>
      <h3> <LuChefHat /> Our Professional <span style={{color:"red"}}>Chef</span></h3>
    </div>
    
    <div className='container d-flex justify-content-center'>
    <div className='row'>
      {
        chef.map((elem , index)=>(
        <div className='chef col-lg-3'>
          <img className='p-2' style={{height:"250px",width:"230px",borderRadius:12}} src={elem.image} alt="" />
        </div>
        ))
      }
     
    </div>
    </div>

    </>
  )
}

export default Chef