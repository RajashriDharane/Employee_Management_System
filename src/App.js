// import logo from './logo.svg';
import './App.css';
import AddEmployee from './AddEmployee';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import GetEmployee from './GetEmployee';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import UpdateEmployee from './UpdateEmployee';
import { Link } from 'react-router-dom';
import AdminNavBar from './AdminNavBar';
import ValidationForm from './ValidationForm';
import AdminDashbord from './AdminDashbord';
import Home from './Home';
import About from './About';
import Service from './Service';
import Contactus from './Contactus';
import EmployeeDashboard from './EmployeeDashboard';
import RegistrationForm from './RegistrationForm';
import LeaveApplication from './LeaveApplication';
import ViewLeaveStatus from './ViewLeaveStatus';

import ApproveLeave from './ApproveLeave';




function App() {
  return (
    <div className="App">
      {/* <AddEmployee></AddEmployee> */}
      {/* <RegistrationForm></RegistrationForm> */}
      
      
      {/* <AdminNavBar></AdminNavBar> */}
      {/* <AdminDashbord></AdminDashbord> */}
      <Routes>

         
        <Route path="/addemployee" element={<AddEmployee></AddEmployee>}></Route>
        <Route path="/getemployee" element={<GetEmployee></GetEmployee>}></Route>
        <Route path="/updateemp/:eid" element={<UpdateEmployee></UpdateEmployee>}></Route>
        <Route path="/home" element={<Home></Home>}></Route>
        <Route path="/about" element={<About></About>}></Route>
        <Route path="/service" element={<Service></Service>}></Route>
        <Route path="contact" element={<Contactus></Contactus>}></Route>
        <Route path="/admindashboard" element={<AdminDashbord></AdminDashbord>}></Route>
        <Route path="/employeedashboard" element={<EmployeeDashboard></EmployeeDashboard>}></Route>
        <Route path="/" element={<RegistrationForm></RegistrationForm>}></Route>
        <Route path="/leaveapplication" element={<LeaveApplication></LeaveApplication>}></Route>
        <Route path="/viewleavestatus" element={<ViewLeaveStatus></ViewLeaveStatus>}></Route>
       {/* <Route path="/update-leave/:id" element={<UpdateLeave></UpdateLeave>}></Route>  */}
       <Route path="/approvalstatus" element={<ApproveLeave></ApproveLeave>}></Route>
    
      </Routes>
     
      
      {/* <GetEmployee></GetEmployee> */}
      
      
 {/* <ValidationForm></ValidationForm>   */}
    </div>
  );
}

export default App;
