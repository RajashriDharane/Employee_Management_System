import axios from 'axios';
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react';
import EmpNavBar from './EmpNavBar';

export default function LeaveApplication() {
    let[eid,setEid]=useState(0);
    let[firstname,setFirstname]=useState("");
    let[lastname,setlastname]=useState("");
    let[reason,setReason]=useState("");
    let[fromdate,setFromDate]=useState("");
    let[todate,setTodate]=useState("");
    let app = process.env.REACT_APP_API_URL;
    
    // let[message,setmessage]=useState("")

    useEffect(()=>{
      let user=JSON.parse(localStorage.getItem("userinfo"));//parse string to object convert
      setEid(user.eid);
      setFirstname(user.firstname);
      setlastname(user.lastname);
     

    },[eid])
    let emp={eid,firstname,lastname,reason,fromdate,todate};
    let applyleave=((e)=>{
        e.preventDefault();
        axios.post(`${app}/apply`,emp)
        .then((res)=>{
            // setmessage(res.data)
            alert(res.data);
        })
        .catch((error)=>{
            alert("Error while applying leave")
        })
        
    })
    
  return (
    <div>
        <EmpNavBar></EmpNavBar>

        <div class="container mt-5">
    <div class="row justify-content-center">
        <div class="col-md-6">

            <div class="card shadow">
                <div class="card-header bg-primary text-white text-center">
                    <h4>Leave Application Form</h4>
                </div>

                <div class="card-body">
                    <form  method="post" onSubmit={applyleave}>

                        
                        <div class="mb-3">
                            <label class="form-label">Employee ID</label>
                            <input type="number" name="eid" class="form-control"  required value={eid}></input>
                        </div>

                        
                        <div class="mb-3">
                            <label class="form-label">First Name</label>
                            <input type="text" name="firstname" class="form-control"  required value={firstname}></input>
                        </div>

                        
                        <div class="mb-3">
                            <label class="form-label">Last Name</label>
                            <input type="text" name="lastname" class="form-control" required value={lastname}></input>
                        </div>

                        
                        <div class="mb-3">
                            <label class="form-label">Reason for Leave</label>
                            <textarea name="reason" class="form-control" rows="3" required onChange={(e)=>{setReason(e.target.value)}}></textarea>
                        </div>

                        
                        <div class="mb-3">
                            <label class="form-label">From Date</label>
                            <input type="date" name="fromdate" class="form-control" required onChange={(e)=>{setFromDate(e.target.value)}}></input>
                        </div>

                    
                            <div class="mb-3">
                            <label class="form-label">To Date</label>
                            <input type="date" name="todate" class="form-control" required onChange={(e)=>{setTodate(e.target.value)}}></input>
                        </div>
                            <div class="d-grid">
                            <button type="submit" class="btn btn-success" onClick={applyleave}> Apply Leave</button>
                        </div>

                    </form>
                </div>
            </div>

        </div>
    </div>
</div>
    </div>
  )
}
