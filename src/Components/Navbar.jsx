import { ShoppingCart } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {

  const navigate =  useNavigate();

  const GoCart = ()=>{
    navigate('/Billing-page');
  }
  return (
    <div>

    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Yummy<span style={{color:"red"}}> Food</span></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a className="nav-link active" aria-current="page" href="#">About</a>
            </li>

            <li class="nav-item">
              <h5 className="nav-link active" onClick={GoCart}><ShoppingCart style={{height:"21px"}}/></h5>
            </li>
          </ul>
        </div>
      </div>
    </nav>
        </div>
  );
};

export default Navbar;
