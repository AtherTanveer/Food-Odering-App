import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <>
<div className='container-fluid'>
        <div className='foofouter row'>
            <div className='pizza_title col-7 align-items-center'>

              <div>
                 <h1>Yummy <span style={{color:"red"}}>Food</span></h1>
                <p>Snacks, meals, and everything in between—pure<br></br> magic on a plate.</p>
              </div>

               <div>
                <button type="button" className="btn">Get Table</button>
               </div>
            </div>
            <div className='pizza_2img col-5'>
            </div>
        </div>
    </div>
    </>
    
  )
}

export default Header
