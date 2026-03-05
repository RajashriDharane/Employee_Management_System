import React from "react";
import AdminNavBar from "./AdminNavBar";
import EmpNavBar from "./EmpNavBar";

export default function About() {
  let user=JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {user.role=="Admin"?<AdminNavBar></AdminNavBar>:<EmpNavBar></EmpNavBar>}

      <div style={styles.page}>
        <div style={styles.card}>

          <h1 style={styles.title}>Employee Management System</h1>
          <p style={styles.subtitle}>
            A complete web-based solution for managing employees efficiently
          </p>

          {/* ABOUT SECTION */}
          <section style={styles.section}>
            <h2 style={styles.heading}>📌 About the System</h2>
            <p style={styles.text}>
              The <b>Employee Management System (EMS)</b> is a full-stack web
              application developed using <b>React</b> for the frontend and
              <b> Spring Boot</b> for the backend.  
              It helps organizations manage employee data securely, efficiently,
              and in a structured manner.
            </p>

            <p style={styles.text}>
              The system is designed with real-world enterprise requirements in
              mind, following proper architecture, validations, and role-based
              access.
            </p>
          </section>

          {/* FEATURES */}
          <section style={styles.section}>
            <h2 style={styles.heading}>⚙️ Core Features</h2>
            <ul style={styles.list}>
              <li>Add new employees with validation</li>
              <li>View employee list and details</li>
              <li>Update employee information</li>
              <li>Delete employee records</li>
              <li>Role-based access (Admin / Employee)</li>
              <li>Username uniqueness validation</li>
              <li>Secure REST API communication</li>
            </ul>
          </section>

          {/* SERVICES */}
          <section style={styles.section}>
            <h2 style={styles.heading}>🛠 Services Provided</h2>

            <div style={styles.serviceBox}>
              <h3>👤 User Registration Service</h3>
              <p>
                Allows new users to register with unique usernames. Backend
                validates data and prevents duplicate usernames.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🧑‍💼 Employee Management Service</h3>
              <p>
                Admin users can add, update, view, and remove employee records
                using secure REST APIs.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🔐 Authentication & Authorization</h3>
              <p>
                Supports role-based access where Admin and Employee have
                different permissions.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>📡 REST API Integration</h3>
              <p>
                Frontend communicates with backend using RESTful APIs and JSON
                for fast and secure data transfer.
              </p>
            </div>
          </section>

          {/* TECHNOLOGY STACK */}
          <section style={styles.section}>
            <h2 style={styles.heading}>💻 Technology Stack</h2>
            <ul style={styles.list}>
              <li>Frontend: React (JSX, Hooks, Axios)</li>
              <li>Backend: Spring Boot, Java</li>
              <li>Database: MySQL</li>
              <li>Architecture: RESTful APIs</li>
              <li>Tools: VS Code, Spring Tool Suite</li>
            </ul>
          </section>

          {/* FOOTER */}
          <p style={styles.footer}>
            This project follows industry-standard coding practices and is
            suitable for real-world enterprise use.
          </p>

        </div>
      </div>
    </div>
  );
}

/* 🎨 INLINE STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px"
  },
  card: {
    background: "#ffffff",
    maxWidth: "900px",
    width: "100%",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "10px"
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "30px"
  },
  section: {
    marginBottom: "30px"
  },
  heading: {
    color: "#4a4a8a",
    marginBottom: "10px"
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#444"
  },
  list: {
    paddingLeft: "20px",
    color: "#444",
    lineHeight: "1.8"
  },
  serviceBox: {
    background: "#f5f6ff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px"
  },
  footer: {
    textAlign: "center",
    color: "#777",
    marginTop: "20px",
    fontSize: "14px"
  }
};
