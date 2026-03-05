import React, { useState } from "react";
import axios from "axios";
import AdminNavBar from "./AdminNavBar";
import { useNavigate } from "react-router-dom";

function RegistrationForm() {

  // FORM STATES
  let app = process.env.REACT_APP_API_URL;
  let [firstname, setFirstname] = useState("");
  let [lastname, setLastname] = useState("");
  let [email, setEmail] = useState("");
  let [contactno, setContactno] = useState("");
  let [gender, setGender] = useState("");
  let [role, setRole] = useState("");
  let [eid, setEid] = useState("");
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [confirmpassword, setConfirmpassword] = useState("");

  let [error, setError] = useState("");
  let [success, setSuccess] = useState("");
  let [loading, setLoading] = useState(false);
  let[isRegistered,setIsRegistered]=useState(false);
  let navigate=useNavigate();
  let userlogin=(e)=>{
    e.preventDefault();
    let logindata={username,password}
    axios.post(`${app}/login`,logindata)
    .then((res)=>{
      let user=res.data
      localStorage.setItem("userinfo",JSON.stringify(user));//stringigfy-object to string converter
      if(user.role=="Admin")
      {
        navigate("/admindashboard")
      }
      else{
        navigate("/employeedashboard")
      }
    })
    .catch((error)=>{
      if(error.response.data)
      {
      alert(error.response.data)
      }
    })
  }

  // REGEX VALIDATIONS
  const nameRegex = /^[A-Za-z]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const contactRegex = /^[0-9]{10}$/;

  // VALIDATION FUNCTION
  const validateForm = () => {

    if (!firstname || !lastname || !email || !contactno || !gender || !role || !username || !password || !confirmpassword) {
      setError("❌ All fields are required");
      return false;
    }

    if (!nameRegex.test(firstname)) {
      setError("❌ First name should contain only letters");
      return false;
    }

    if (!nameRegex.test(lastname)) {
      setError("❌ Last name should contain only letters");
      return false;
    }

    if (!emailRegex.test(email)) {
      setError("❌ Please enter a valid email address");
      return false;
    }

    if (!contactRegex.test(contactno)) {
      setError("❌ Contact number must be exactly 10 digits");
      return false;
    }

    if (password !== confirmpassword) {
      setError("❌ Passwords do not match");
      return false;
    }

    if (role === "Employee" && !eid) {
      setError("❌ Employee ID is required for Employee role");
      return false;
    }

    return true;
  };

  // SUBMIT HANDLER
  let handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    let user = {
      firstname,
      lastname,
      email,
      contactno: Number(contactno),
      gender,
      role,
      eid: role === "Employee" ? eid : 0,
      username,
      password,
      confirmpassword
    };

    try {
      setLoading(true);

      let response = await axios.post(`${app}/register`,user);

      if (response.data === "This username already exists...Please try another username") {
        setError("❌ This username already exists");
      } 
      else if (response.data === "Registration Successful") {
        setSuccess("🎉 Registration Successful");
        alert("Registration Successful");
        setFirstname("");
        setLastname("");
        setEmail("");
        setGender("");
        setUsername("");
        setPassword("");
        setRole("");
        setConfirmpassword("");
        setEid(0);
        setContactno(0);
        setIsRegistered(true);
      }

    } catch (err) {
      setError("❌ Server error. Please try again later");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      

      <div style={styles.container}>
        <div style={styles.card}>
          {!isRegistered?
          <form onSubmit={handleSubmit}>
            <h2 style={styles.title}>Registration Form</h2>
          <p style={styles.subtitle}>Employee Management System</p>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}


            <div style={styles.row}>
              <input style={styles.input} placeholder="First Name"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)} />

              <input style={styles.input} placeholder="Last Name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)} />
            </div>

            <input style={styles.input} placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} />

            <input style={styles.input} placeholder="Contact Number"
              value={contactno}
              onChange={(e) => setContactno(e.target.value)} />

            <div style={styles.row}>
              <select style={styles.input}
                value={gender}
                onChange={(e) => setGender(e.target.value)}>
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <select style={styles.input}
                value={role}
                onChange={(e) => setRole(e.target.value)}>
                <option value="">Role</option>
                <option>Admin</option>
                <option>Employee</option>
              </select>
            </div>

            {role === "Employee" &&
              <input style={styles.input} placeholder="Employee ID"
                value={eid}
                onChange={(e) => setEid(e.target.value)} />
            }

            <input style={styles.input} placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)} />

            <input style={styles.input} type="password" placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} />

            <input style={styles.input} type="password"
              placeholder="Confirm Password"
              value={confirmpassword}
              onChange={(e) => setConfirmpassword(e.target.value)} />

            <button
              style={styles.button}
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button><br></br>
<button  className="btn btn-info" onClick={()=>{setIsRegistered(true)}}>Aleready Register?Click here for login</button>

          </form>:
         

      <form onSubmit={userlogin}>
         <h3>Login form</h3>
        <input type="text"
          placeholder="Username"
          className="form-control mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}></input>

        <input type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}></input>

        <button className="btn btn-success">Login</button>
        <br></br>
        <button  className="btn btn-primary" onClick={()=>{setIsRegistered(false)}}>New user?Click here for registration</button>

      </form>
}
        </div>
      </div>
    </div>
  );
}

export default RegistrationForm;

/* 🎨 STYLES */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)"
  },
  card: {
    background: "#fff",
    padding: "30px",
    width: "420px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },
  title: { textAlign: "center" },
  subtitle: {
    textAlign: "center",
    color: "gray",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  row: {
    display: "flex",
    gap: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer"
  },
  error: { color: "red", textAlign: "center", marginBottom: "10px" },
  success: { color: "green", textAlign: "center", marginBottom: "10px" }
};
