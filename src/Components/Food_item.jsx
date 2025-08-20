import React, { useContext, useState } from 'react'
import { assets, food_list } from '../assets/assets'
import { useNavigate } from 'react-router-dom';
import FoodBill from './FoodBill';
import { Itemcount } from '../Context/itemcount';


const Food_item = ({ name,description,price,image ,index ,key ,feed ,setchanger}) => {
     const {itemcount,increment,decrement} = useContext(Itemcount);

    const buyNeviagte = useNavigate();


    const buyPage =()=>{
        buyNeviagte("/buyPage" ,{
            state:{
                buyname:name,
                buyprice:price,
                buyitemcount:itemcount,
                buydescription:description,
                buyimage:image,
            }
        });
    }


 

  return (
    <div className='shoppingCard m-2' >
        <div>
            <div>
                <div>
                    <img src={image} className='img-fluid' style={{height:"200px", width :"300px"}}/>
                </div>

                <div className='pt-2 ps-3 foodNDP'>
                    <p id="name">{name}</p>
                    <p>{description}</p>
                    <p>${price}</p>
                </div>
                <div className='ps-3 row d-flex justify-content-center'>
                   
                    <div className='col-2'>
                    <img src={assets.plus} style={{height:"26px"}} key={index} onClick={()=>increment(index)}/>
                    </div>
                    <div className='col-1'>
                    <p>{itemcount[index]||0}</p>
                    </div>
                    <div className='col-2'>
                    <img src={assets.minus} style={{height:"28px"}} className={`${(itemcount[index]||0) <= 0 ? `notshow` : `onshow`}`} key={index} onClick={()=>decrement(index)}/>
                    </div>
                    
                   
                </div>
                <div className='row d-flex justify-content center'>
                    <div className='col-12 p-2 d-flex justify-content-center'>
                    <button key={index} className='btn btn-danger' style={{fontSize:"15px"}} onClick={()=>setchanger(index)}>{feed === true ? "Added":"Add to cart"}</button>
                    </div>
                  
                </div>
               
            </div>
        </div>
    </div>
  )
}

export default Food_item