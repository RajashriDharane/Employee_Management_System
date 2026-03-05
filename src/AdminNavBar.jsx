import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

export default function () {
  let navigate=useNavigate();
  let logout=()=>{
         navigate("/");
  }
  let user=JSON.parse(localStorage.getItem("userinfo"))
  return (
    <div>
        
        <nav class="navbar navbar-expand-lg navbar-light bg-primary">
  <div class="container-fluid">
    <a class="navbar-brand text-light fs-1" thref="#">EMS</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
         <Link to="/home" className="nav-link text-light fs-4 active">Home</Link>
        </li>
        
        <li class="nav-item">
          <Link to="/addemployee" className="nav-link  text-light fs-4">AddEmployee</Link>
        </li>
        <li class="nav-item">
         <Link to="/getemployee" className="nav-link text-light fs-4">GetEmployee</Link>
        </li>
        <li class="nav-item">
         <Link to="/approvalstatus" className="nav-link text-light fs-4">ApproveLeave</Link>
        </li>
        
        <li class="nav-item">
         <Link to="/about" className="nav-link text-light fs-4">About</Link>
        </li>
        <li class="nav-item">
         <Link to="/service" className="nav-link text-light fs-4">OurServices</Link>
        </li>
        <li class="nav-item">
         <Link to="/contact" className="nav-link text-light fs-4">Contactus</Link>
        </li>
        
        
        
      </ul>
     <p className='text-light fs-4 p-4 '>Welcome,{user.firstname}</p>
     <button className='btn btn-success text-light fs-4' onClick={logout}>Logout</button>
    
    </div>
  </div>
</nav>
    </div>
  )
}
