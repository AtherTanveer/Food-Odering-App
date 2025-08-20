import React from "react";
import Navbar from "./Components/Navbar";
import { Routes,Route, Router } from "react-router-dom";
import Home from "./Pages/Home";
import FoodBill from "./Components/FoodBill";
import Footer from "./Components/Footer";

const App=()=>{
    return( 
        <div>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                {/* <Route path="./About" element={<About/>}/> */}
                <Route path="/Billing-page" element={<FoodBill/>}/>
            </Routes>
            <Footer/>
        </div>
    )
}

export default App