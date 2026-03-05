import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import EmpNavBar from './EmpNavBar';

export default function GetEmployee() {
    let[employees,setEmployee]=useState([]);
    let navigate=useNavigate();
    let[searchResult,setSearchResult]=useState([]);
    let[searchfirstname,setSearchFirstName]=useState("");
    let[searchlastname,setSearchLastName]=useState("");
    let[searchdesig,setSearchDesign]=useState("");
    let[searchdept,setSearchDept]=useState("");
    let app = process.env.REACT_APP_API_URL;
    let searchbyfirstname=()=>{
      axios.get(`${app}/findbyfirstname?firstname=${searchfirstname}`)
      .then((response)=>{
        if(response.data.length==0)
        {
          alert("No Record Found")
        }
        setSearchResult(response.data);
        setSearchFirstName("");
      })
      .catch((error)=>{
        alert("Error in search by firstname operation....")
      })
    }
    let searchbylastname=()=>{
      axios.get(`${app}/findbylastname?lastname=${searchlastname}`)
      .then((response)=>{
        if(response.data.length==0)
        {
          alert("No Record Found")
        }
        setSearchResult(response.data);
        setSearchLastName("");
      })
      .catch((error)=>{
        alert("Error in search by lastname operation....")
      })
    }
    let searchbydept=()=>{
      axios.get(`${app}/findbydept?dept=${searchdept}`)
      .then((response)=>{
        if(response.data.length==0)
        {
          alert("No Record Found")
        }
        setSearchResult(response.data);
        setSearchDept("");
      })
      .catch((error)=>{
        alert("Error in search by Department operation....")
      })
    }
    let searchbydesignation=()=>{
      axios.get(`${app}/findbydesignation?designation=${searchdesig}`)
      .then((response)=>{
        if(response.data.length==0)
        {
          alert("No Record Found")
        }
        setSearchResult(response.data);
        setSearchDesign("");
      })
      .catch((error)=>{
        alert("Error in search by Designation operation....")
      })
    }
    useEffect(()=>{
         axios.get(`${app}/findallemp`)
         .then((response)=>{
             setEmployee(response.data)
         })
         .catch((error)=>{
          alert("Error....")
         })
    },[employees])
    
    

  return (
    <div>
        
        <h1 className='w-100 bg-danger text-light fs-1' style={{"height":"50px"}}>Welcome to EmployeeDashboard</h1>
        <EmpNavBar></EmpNavBar>
      <div className="container">
        <div className="row">
          <div className="col-3">
            <input type="text" placeholder="Search by firstname" value={searchfirstname} onChange={(e)=>{setSearchFirstName(e.target.value)}}></input>
            <button className='btn btn-warning' onClick={searchbyfirstname}>Search</button>
          </div>
          <div className="col-3">
            <input type="text" placeholder="Search by lastname" value={searchlastname} onChange={(e)=>{setSearchLastName(e.target.value)}}></input>
            <button className='btn btn-warning' onClick={searchbylastname}>Search</button>
          </div>
          <div className="col-3">
            <input type="text" placeholder="Search by Department" value={searchdept} onChange={(e)=>{setSearchDept(e.target.value)}}></input>
            <button className='btn btn-warning' onClick={searchbydept}>Search</button>
          </div>
          <div className="col-3">
            <input type="text" placeholder="Search by Designation" value={searchdesig} onChange={(e)=>{setSearchDesign(e.target.value)}}></input>
            <button className='btn btn-warning' onClick={searchbydesignation}>Search</button>
          </div>
          

        </div>
      </div>
      
      
            <div className="container">
                <div className="row">
                    {
                        (searchResult.length>0?searchResult:employees).map((emp)=>
<div class="card col-4"  style={{"width":"18rem"}}>
  <img 
  src={emp.profile} 
  class="card-img-top" 
  alt="..." 
  style={{ width: "100%", height: "200px", objectFit: "cover" }}
/>
  <div class="card-body">
    <h5 class="card-title">{emp.firstname}&nbsp;{emp.lastname}</h5>
    <p class="card-text">
        <p>Gender: <strong>{emp.gender}</strong></p>
        <p>Department: <strong>{emp.dept}</strong></p>
        <p>Designation: <strong>{emp.designation}</strong></p>
        <p>Contact no: <strong>{emp.contactno}</strong></p>
        <p>Email: <strong>{emp.email}</strong></p>
        <p>DOB: 
            <strong>{emp.dob}</strong></p>

    </p>
    
  </div>
</div>
            
                        )
                    }
                    </div>
                </div>
        
    </div>
  )
}
