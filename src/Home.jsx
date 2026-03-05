import React from 'react'
import AdminNavbar from './AdminNavBar'
import EmpNavBar from './EmpNavBar'

export default function Home() {

  const user = JSON.parse(localStorage.getItem("userinfo") || "{}");

  return (
    <div>
      {/* Navbar */}
      {user?.role === "Admin" ?<AdminNavbar></AdminNavbar>: <EmpNavBar />}

      {/* HERO SECTION */}
      <div
        className="container-fluid text-white py-5"
        style={{
          background: "linear-gradient(135deg, #2563eb, #1e40af)"
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Employee Management System
          </h1>

          <p className="fs-5 mt-3 opacity-75">
            Smart solution to manage employees, departments & performance
          </p>

          <span className="badge bg-light text-primary fs-6 mt-3">
            Logged in as {user?.role}
          </span>
        </div>
      </div>

      

      {/* FEATURES */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">System Features</h2>
          <p className="text-muted fs-5">
            Powerful tools to manage your workforce efficiently
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card h-100 shadow feature-card">
              <div className="card-body text-center">
                <h1>👤</h1>
                <h5 className="fw-bold mt-3">Employee Management</h5>
                <p className="text-muted">
                  Add, edit, delete and manage employee profiles easily.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow feature-card">
              <div className="card-body text-center">
                <h1>🏢</h1>
                <h5 className="fw-bold mt-3">Department Control</h5>
                <p className="text-muted">
                  Organize employees into departments with defined roles.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow feature-card">
              <div className="card-body text-center">
                <h1>📈</h1>
                <h5 className="fw-bold mt-3">Reports & Analytics</h5>
                <p className="text-muted">
                  Track attendance, performance and generate reports.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      

      {/* INLINE CSS FOR EFFECTS */}
      <style>{`
        .stat-card {
          transition: transform 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-8px);
        }

        .feature-card {
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          background: linear-gradient(135deg, #eff6ff, #dbeafe);
          transform: translateY(-6px);
        }
      `}</style>
    </div>
  )
}