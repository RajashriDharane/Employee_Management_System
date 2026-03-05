import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import AdminNavBar from './AdminNavBar'

export default function ApproveLeave() {
    let app = process.env.REACT_APP_API_URL;
    let [leaves,setLeaves]=useState([])
    let updatestatus=(id,action)=>{
        axios.put(`${app}/status?id=${id}&action=${action}`)
        .then(()=>{
           alert("Leave status updated successfully")
        })
        .catch((error)=>{
          alert(error)
        })
    }
    useEffect(()=>
        {
        axios.get(`${app}/all`)
        .then((response)=>{
            setLeaves(response.data);
        })
        .catch((error)=>{
                alert(error)
        })
    },[leaves])

  return (
    <div>
        <AdminNavBar></AdminNavBar>
    <table className="table table-bordered border-success">
       
        <tr>
            <th>leaveid</th>
            <th>EmpID</th>
            <th>Firstname</th>
            <th>lastname</th>
            <th>Reason</th>
            <th>fromdate</th>
            <th>Todate</th>
            <th>Status</th>
            <th>Actions</th>
            <td></td>
            
        </tr>
        
        {
            leaves.map((l)=>
           <tr>
            <td>{l.id}</td>
            <td>{l.eid}</td>
            <td>{l.firstname}</td>
            <td>{l.lastname}</td>
            <td>{l.reason}</td>
            <td>{l.fromdate}</td>
            <td>{l.todate}</td>
            <td>{l.status}</td>
            <td>
                <button className="btn btn-success btn-sm rounded-pill me-2 px-3" style={{ backgroundColor: "#198754" }} onClick={()=>{updatestatus(l.id,"approve")}}>Approve</button>
                <button className="btn btn-danger btn-sm rounded-pill me-2 px-3"  style={{ backgroundColor: "#dc3545" }} onClick={()=>{updatestatus(l.id,"reject")}}>Reject</button>
            </td>

           </tr>

            )
        }
    </table>
    </div>
  )
}
