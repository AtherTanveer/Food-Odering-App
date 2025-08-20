import React from 'react'
import { useLocation } from 'react-router-dom'

const Buypage = () => {
   const loaction = useLocation();
   const {buyname,buyprice, buyitemcount ,buydescription ,buyimage} = loaction.state ||{};
  return (
    <div>
        <img src={buyimage}/>   
    </div>
  )
}

export default Buypage