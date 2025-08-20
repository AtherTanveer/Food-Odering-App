import React from "react";
import { menu_list } from "../assets/assets";

const Menu=({category,setCategory})=>{
    return(
        <div className="container mt-5 menu">
            <h6>Our Menu</h6>
            <h2>check our <span>Yummy Menu</span></h2>
            
            <div className="row-menu mt-4">
                {
                    menu_list.map((item,index)=>{
                        return(
                            <div className="Active" key={index} onClick={()=>setCategory(item.menu_name)}> 
                                <img src={item.menu_image} alt="" className={category===item.menu_name?"active":""} style={{height:"100px" , borderRadius:"200px"}}/>
                                <p>{item.menu_name}</p>
                            </div>
                        )

                    }
                )
                }

                <div className='m-2 mb-4 mt-4'>
                    <button className='btn btn-light' onClick={()=> setCategory("All")}>All</button>
                </div>

            </div>
        </div>
    )
}

export default Menu