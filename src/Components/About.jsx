import React from 'react'
import { assets } from '../assets/assets'
const About = () => {
  return (
    <div className='container about mt-5'>
      <h6>about us</h6>
      <h2>learn more <span>about us</span></h2>
      <div className='row gy-5'>
        <div className="col-lg-6">
            <img src={assets.aboutimg} alt="" className='img-fluid'/>
        </div>
        <div className="col-lg-6">
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reprehenderit itaque odit repudiandae, consectetur reiciendis error sequi atque aut nisi labore. Molestias tempore quas corporis nobis aliquam distinctio quibusdam, ratione illo?
            Nam sit voluptas, commodi dolor nisi exercitationem? Odio doloremque excepturi perspiciatis ex earum repellendus ad ratione sequi quaerat vero dolorum voluptatibus, autem tempore quia unde. Tempore perspiciatis recusandae unde ut?</p>
            <ul>
                <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam corrupti consectetur dolores atque, reprehenderit similique iure incidunt! Illo, vitae quis deserunt nam expedita quos. Minus esse ipsam et ipsum est.</li>
                <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam corrupti consectetur dolores atque, reprehenderit similique iure incidunt! Illo, vitae quis deserunt nam expedita quos. Minus esse ipsam et ipsum est.</li>
                <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam corrupti consectetur dolores atque, reprehenderit similique iure incidunt! Illo, vitae quis deserunt nam expedita quos. Minus esse ipsam et ipsum est.</li>
            </ul>
        </div>
      </div>
    </div>
  )
}

export default About
