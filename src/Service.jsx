import React from "react";
import AdminNavBar from "./AdminNavBar";
import EmpNavBar from "./EmpNavBar";

export default function Service() {
  let user=JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {user.role=="Admin"?<AdminNavBar></AdminNavBar>:<EmpNavBar></EmpNavBar>}

      <div style={styles.page}>
        <div style={styles.card}>

          <h1 style={styles.title}>Our Services</h1>
          <p style={styles.subtitle}>
            Powerful services designed for efficient employee management
          </p>

          {/* SERVICES GRID */}
          <div style={styles.grid}>

            <div style={styles.serviceBox}>
              <h3>➕ Add New Employee</h3>
              <p>
                Allows administrators to add new employees with proper form
                validation to ensure accurate data entry.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>📋 View Employee List</h3>
              <p>
                Displays all employees in a structured tabular format with
                sorting and easy readability.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>✏️ Update Employee Details</h3>
              <p>
                Enables editing employee information such as designation,
                department, and contact details.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🗑️ Delete Employee Record</h3>
              <p>
                Provides secure deletion of employee records with confirmation
                to avoid accidental data loss.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🔍 Search by First Name</h3>
              <p>
                Quickly find employees using their first name for faster access
                to records.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🔎 Search by Last Name</h3>
              <p>
                Allows searching employees using last name for accurate filtering.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>🏢 Search by Department</h3>
              <p>
                Helps administrators filter employees department-wise for better
                organization management.
              </p>
            </div>

            <div style={styles.serviceBox}>
              <h3>💼 Search by Designation</h3>
              <p>
                Enables searching employees based on their job roles and
                designations.
              </p>
            </div>

          </div>

          {/* EXTRA INFO */}
          <div style={styles.footerBox}>
            <p>
              All services are powered by secure REST APIs using Spring Boot and
              provide real-time data updates through React for a smooth and
              responsive user experience.
            </p>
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
    background: "linear-gradient(to right, #43cea2, #185a9d)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px"
  },
  card: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "1000px",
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },
  serviceBox: {
    background: "#f3f6ff",
    padding: "20px",
    borderRadius: "10px",
    transition: "transform 0.3s",
    cursor: "pointer"
  },
  footerBox: {
    marginTop: "30px",
    padding: "15px",
    background: "#eef1ff",
    borderRadius: "8px",
    textAlign: "center",
    color: "#444"
  }
};
