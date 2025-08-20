import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { food_list } from '../assets/assets';
import { Food_filter } from '../Context/Foodfilter';
import { Itemcount } from '../Context/itemcount';


const FoodBill = () => {

  // const {Fookhook} = useContext(StoreContext);
    // const location =  useLocation();
    // const { bilname, bilprice, bilitemcount,bildescription, bilimage, bilindex} = location.state || {};
    // alert( bilindex);

    const {givefoodhook} = useContext(Food_filter)
    const {itemcount,increment,decrement} = useContext(Itemcount);
    // alert(index);
    console.log(food_list.length);
     const {Foodhook , setFoodhook} = givefoodhook();

    const Show = Foodhook.map((item,idx)=>({...item, originalindex:idx})) .filter((elem => elem.feed===true));

  // alert("bill")

  return (
    <div>
      <h4 className='pb-4 container text-center'>Your Food</h4>
      {
        Show.map((elem , i)=>(
          <div className='container mb-5' key={i}>
            <div className='row mt-3'>
                <div className='col-lg-6'>
                
                <p>Name - {elem.name}</p>
                <p>Description - {elem.description}</p>
                <p>Price - ${elem.price}</p>
                <p>total - ${elem.price*itemcount[elem.originalindex]||0}</p>
                <p>Quantity - {itemcount[elem.originalindex]||0}</p>

                </div>

                <div className='d-flex justify-content-center'>
                
                </div>

            </div>

            <div className='container mt-5'>
            <table class="table">
  <thead>
    <tr>
      <th scope="col">count</th>
      <th scope="col">Image</th>
      <th scope="col">Name</th>
      <th scope="col">Price</th>
      <th scope="col">Quantity</th>
      <th scope="col">Total</th>
     
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td><img src={elem.image} className='img-fluid rounded' style={{height:"38px",width:"40px"}}/></td>
      <td>{elem.name}</td>
      <td>${elem.price}</td>
      <td>{itemcount[elem.originalindex]||0}</td>
      <td>${elem.price * itemcount[elem.originalindex]||0 }</td>
    </tr>
    
  </tbody>
</table>
            </div>

        </div>
        ))
      }
        
    </div>
  )
}

export default FoodBill