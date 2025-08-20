import React from 'react'
import { gallery } from '../assets/assets'
const Gallary = () => {
  return (
    <div>
         <div className='container mt-4 mb-5'>
      <div className='text-center'>
        <h3>Our <span style={{color:"red"}}>Gallery</span></h3>
      </div>

      <div className='row d-flex justify-content-center'>
        {
          gallery.map((elem,index)=>(
            <>
           <div className='gellary col-lg-3 d-flex justify-content-center m-4'>
            <div  className='row'>
              <div className='col-lg-12'>
                <img className='p-3' style={{height:"260px",width:"290px"}} src={elem.image} alt="" />
              </div>
  
              <div className='col-lg-12 p-4'>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In quisquam iusto assumenda provident officiis enim tempora</p>
              </div>
            </div>
           </div>
            
            </>
           
          ))
        }
        
      </div>
    </div>
    </div>
  )
}

export default Gallary