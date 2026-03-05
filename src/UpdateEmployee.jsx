import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function UpdateEmployee() {

  const { eid } = useParams();
  const navigate = useNavigate();

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [contactno, setContactno] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [adharcardno, setAdharcardno] = useState("");
  const [dept, setDept] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [exp, setExp] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");
  const [profile, setProfile] = useState("");
  let app = process.env.REACT_APP_API_URL;

  useEffect(() => {
    axios.get(`${app}/findbyeid?eid=${eid}`)
      .then(res => {
        const d = res.data || {};
        setFirstname(d.firstname || "");
        setLastname(d.lastname || "");
        setEmail(d.email || "");
        setContactno(d.contactno || "");
        setGender(d.gender || "");
        setDob(d.dob || "");
        setAdharcardno(d.adharcardno || "");
        setDept(d.dept || "");
        setDesignation(d.designation || "");
        setSalary(d.salary || "");
        setExp(d.exp || "");
        setAddress(d.address || "");
        setStatus(d.status || "");
        setProfile(d.profile || "");
      });
  }, [eid]);

  const handleProfile = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfile(URL.createObjectURL(e.target.files[0]));
    }
  };

  const updateEmployee = (e) => {
    e.preventDefault();
    const emp = {
      firstname, lastname, email, contactno, gender, dob,
      adharcardno, dept, designation, salary, exp, address, status, profile
    };

    axios.put(`${app}/updatebyeid?eid=${eid}`, emp)
      .then(res => {
        alert(res.data);
        navigate(-1);
      })
      .catch(() => alert("Update Failed"));
  };

  return (
    <div
      className="container-fluid py-3"
      style={{ background: "#eef2f7", fontFamily: "Montserrat, sans-serif" }}
    >
      <div className="container">

        {/* MAIN TITLE */}
        <div
          className="text-center text-white rounded shadow-sm p-3 mb-3"
          style={{ background: "linear-gradient(135deg,#667eea,#764ba2)" }}
        >
          <h3 className="fw-bold mb-0">Update Employee</h3>
          <small className="opacity-75">Employee Management System</small>
        </div>

        <form onSubmit={updateEmployee}>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-3">

              {/* SECTION HEADING STYLE */}
              <h6 className="fw-bold text-uppercase text-primary border-start border-4 ps-2 mb-2">
                👤 Personal Information
              </h6>

              <div className="row g-2">
                <div className="col-md-6">
                  <label className="form-label mb-1">First Name</label>
                  <input className="form-control" value={firstname}
                    onChange={e => setFirstname(e.target.value)} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label mb-1">Last Name</label>
                  <input className="form-control" value={lastname}
                    onChange={e => setLastname(e.target.value)} />
                </div>

                <div className="col-md-6">
                  <label className="form-label mb-1">Email</label>
                  <input type="email" className="form-control" value={email}
                    onChange={e => setEmail(e.target.value)} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label mb-1">Contact No</label>
                  <input className="form-control" value={contactno}
                    onChange={e => setContactno(e.target.value)} required />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Gender</label>
                  <select className="form-select" value={gender}
                    onChange={e => setGender(e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">DOB</label>
                  <input type="date" className="form-control" value={dob}
                    onChange={e => setDob(e.target.value)} />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Aadhar No</label>
                  <input className="form-control" value={adharcardno}
                    onChange={e => setAdharcardno(e.target.value)} />
                </div>
              </div>

              {/* JOB INFO */}
              <h6 className="fw-bold text-uppercase text-primary border-start border-4 ps-2 mt-3 mb-2">
                💼 Job Information
              </h6>

              <div className="row g-2">
                <div className="col-md-4">
                  <label className="form-label mb-1">Department</label>
                  <input className="form-control" value={dept}
                    onChange={e => setDept(e.target.value)} />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Designation</label>
                  <input className="form-control" value={designation}
                    onChange={e => setDesignation(e.target.value)} />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Salary</label>
                  <input className="form-control" value={salary}
                    onChange={e => setSalary(e.target.value)} />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Experience</label>
                  <input className="form-control" value={exp}
                    onChange={e => setExp(e.target.value)} />
                </div>

                <div className="col-md-4">
                  <label className="form-label mb-1">Status</label>
                  <select className="form-select" value={status}
                    onChange={e => setStatus(e.target.value)}>
                    <option>Active</option>
                    <option>Probation</option>
                    <option>On Leave</option>
                    <option>Resigned</option>
                  </select>
                </div>

                <div className="col-md-4 text-center">
                  <label className="form-label mb-1">Profile</label>
                  <input type="file" className="form-control mb-1"
                    onChange={handleProfile} />
                  {profile && (
                    <img src={profile} alt="Preview"
                      className="rounded-circle shadow-sm"
                      width="90" height="90" />
                  )}
                </div>
              </div>

              {/* ADDRESS */}
              <h6 className="fw-bold text-uppercase text-primary border-start border-4 ps-2 mt-3 mb-2">
                📍 Address
              </h6>

              <textarea
                className="form-control"
                rows="2"
                value={address}
                onChange={e => setAddress(e.target.value)}
              />

              {/* BUTTONS */}
              <div className="text-center mt-3">
                <button className="btn btn-success px-4 me-2">
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={() => navigate(-1)}
                >
                  Back
                </button>
              </div>

            </div>
          </div>
        </form>

      </div>
    </div>
  );
}
