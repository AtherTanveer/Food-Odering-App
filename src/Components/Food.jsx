import React,{useContext, useEffect, useState} from 'react'
import { StoreContext } from '../Context/StoreContext'

import Food_item from './Food_item'
import FoodBill from './FoodBill'
// import { givefoodhook } from '../assets/assets'
import { Food_filter } from '../Context/Foodfilter'

    const Food = ({category ,setCategory}) => {
      
    const{food_list}=useContext(StoreContext)
    console.log(food_list);
    const{givefoodhook} = useContext(Food_filter)

    const {Foodhook , setFoodhook} = givefoodhook();
    const setchanger =(index)=>{
      setFoodhook((prev)=>{
             return prev.map((elem,elemindex)=>{
                 if(elemindex===index) return {...elem , feed:!elem.feed};
                //  alert(feed);
                 return elem;
             })
            
         })
        

        

    }


   
  return (
  
    <div className='container'>
      {/* <div>
      <FoodBill Fookhook={Fookhook.filter(item => item.feed)} />
      </div> */}
      
      <div className='row gy-5 d-flex justify-content-center'>
        {Foodhook.map((item,index)=>
        {
          if(category==="All" || category===item.category){
            return (
              <div className='col-lg-3'>
                <Food_item key={index} index={index} name = {item.name} description={item.description} price ={item.price} image={item.image} feed={item.feed} setchanger={setchanger}/>
                {/* <FoodBill feed={item.feed} Fookhook={Fookhook} /> */}
              </div>
            )
          }
        })}
      </div>
    </div>
  )
}

export default Food
