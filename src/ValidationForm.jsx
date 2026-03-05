import axios from 'axios';
import React, { useState } from 'react';

export default function AddEmployee() {

  let [firstname, setFirstname] = useState("");
  let [lastname, setLastname] = useState("");
  let [email, setEmail] = useState("");
  let [contactno, setContactno] = useState("");
  let [gender, setGender] = useState("");
  let [dob, setDob] = useState("");
  let [adharcardno, setAdharcardno] = useState("");
  let [panno, setPanno] = useState("");
  let [salary, setSalary] = useState("");
  let [exp, setExp] = useState("");
  let [profile, setProfile] = useState(null);
  let app = process.env.REACT_APP_API_URL;
  let handleProfile = (e) => {
    setProfile(e.target.files[0]);
  };

  /* ---------- ALERT VALIDATION ---------- */
  let validateForm = () => {

    if (!firstname.trim()) {
      alert("First Name is required");
      return false;
    }

    if (firstname.length < 3) {
      alert("First Name must be at least 3 characters");
      return false;
    }

    if (!lastname.trim()) {
      alert("Last Name is required");
      return false;
    }

    if (!email) {
      alert("Email is required");
      return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter valid email address");
      return false;
    }

    if (!contactno) {
      alert("Contact Number is required");
      return false;
    }

    if (!/^[0-9]{10}$/.test(contactno)) {
      alert("Contact number must be 10 digits");
      return false;
    }

    if (!gender) {
      alert("Please select gender");
      return false;
    }

    if (!dob) {
      alert("Date of Birth is required");
      return false;
    }

    if (adharcardno && !/^[0-9]{12}$/.test(adharcardno)) {
      alert("Aadhar number must be 12 digits");
      return false;
    }

    if (panno && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panno)) {
      alert("Invalid PAN format (ABCDE1234F)");
      return false;
    }

    if (salary && salary <= 0) {
      alert("Salary must be greater than 0");
      return false;
    }

    if (exp && exp < 0) {
      alert("Experience cannot be negative");
      return false;
    }

    if (!profile) {
      alert("Please upload profile file");
      return false;
    }

    return true;
  };

  /* ---------- SUBMIT ---------- */
  let addempdata = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    let formData = new FormData();
    formData.append("firstname", firstname);
    formData.append("lastname", lastname);
    formData.append("email", email);
    formData.append("contactno", contactno);
    formData.append("gender", gender);
    formData.append("dob", dob);
    formData.append("adharcardno", adharcardno);
    formData.append("panno", panno);
    formData.append("salary", salary);
    formData.append("exp", exp);
    formData.append("profile", profile);

    axios.post(`${app}/addemp`, formData)
      .then(() => {
        alert("✅ Employee Added Successfully");
      })
      .catch(() => {
        alert("❌ Error while saving employee");
      });
  };

  return (
    <div className="container mt-4">
      <form onSubmit={addempdata}>

        <input className="form-control mb-2" placeholder="First Name"
          onChange={e => setFirstname(e.target.value)} />

        <input className="form-control mb-2" placeholder="Last Name"
          onChange={e => setLastname(e.target.value)} />

        <input className="form-control mb-2" placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input className="form-control mb-2" placeholder="Contact Number"
          onChange={e => setContactno(e.target.value)} />

        <select className="form-select mb-2"
          onChange={e => setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input type="date" className="form-control mb-2"
          onChange={e => setDob(e.target.value)} />

        <input className="form-control mb-2" placeholder="Aadhar"
          onChange={e => setAdharcardno(e.target.value)} />

        <input className="form-control mb-2" placeholder="PAN"
          onChange={e => setPanno(e.target.value)} />

        <input className="form-control mb-2" placeholder="Salary"
          onChange={e => setSalary(e.target.value)} />

        <input className="form-control mb-2" placeholder="Experience"
          onChange={e => setExp(e.target.value)} />

        <input type="file" className="form-control mb-3"
          onChange={handleProfile} />

        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
}
