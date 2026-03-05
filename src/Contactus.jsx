import React, { useState } from "react";
import AdminNavBar from "./AdminNavBar";
import EmpNavBar from "./EmpNavBar";

export default function Contactus() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  let user=JSON.parse(localStorage.getItem("userinfo"));

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("✅ Thank you for contacting us. We will get back to you soon!");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div>
      {user.role=="Admin"?<AdminNavBar></AdminNavBar>:<EmpNavBar></EmpNavBar>}

      <div style={styles.page}>
        <div style={styles.card}>

          <h1 style={styles.title}>Contact Us</h1>
          <p style={styles.subtitle}>
            We'd love to hear from you. Please fill out the form below.
          </p>

          {success && <p style={styles.success}>{success}</p>}

          <form onSubmit={handleSubmit}>

            <div style={styles.field}>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <input
                style={styles.input}
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Message</label>
              <textarea
                style={styles.textarea}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button style={styles.button} type="submit">
              Send Message
            </button>

          </form>

          {/* CONTACT INFO */}
          <div style={styles.infoBox}>
            <p><b>Email:</b> rajashridharane@gmail.com</p>
            <p><b>Phone:</b> +91 8668294034</p>
            <p><b>Office:</b> Pune, Maharashtra, India</p>
          </div>

        </div>
      </div>
    </div>
  );
}

/* 🎨 INLINE STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px"
  },
  card: {
    background: "#fff",
    width: "100%",
    maxWidth: "500px",
    padding: "35px",
    borderRadius: "12px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
  },
  title: {
    textAlign: "center",
    marginBottom: "5px",
    color: "#333"
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#666"
  },
  success: {
    color: "green",
    textAlign: "center",
    marginBottom: "15px"
  },
  field: {
    marginBottom: "15px"
  },
  label: {
    fontWeight: "bold",
    marginBottom: "5px",
    display: "block"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    resize: "none"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#0072ff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px"
  },
  infoBox: {
    marginTop: "25px",
    textAlign: "center",
    color: "#555",
    fontSize: "14px"
  }
};
