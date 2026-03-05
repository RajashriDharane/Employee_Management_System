import React, { use, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ViewLeaveStatus() {

  const [leavedetails, setLeavedetails] = useState([]);
  const navigate = useNavigate();

  const [showmodal, setShowmodal] = useState(false);
  const [fromdate, setFromdate] = useState("");
  const [todate, setTodate] = useState("");
  const [reason, setReason] = useState("");
  const [id, setId] = useState(0);

  let app = process.env.REACT_APP_API_URL

  useEffect(() => {
    show();
  }, []);

  const show = () => {
    const user = JSON.parse(localStorage.getItem("userinfo"));
    if (user?.eid) {
      axios
        .get(`${app}/by-id?id=${user.eid}`)
        .then(res => setLeavedetails(res.data))
        .catch(() => alert("Error in data retrieve operation"));
    }
  };

  const update = (leave) => {
    setId(leave.id);
    setReason(leave.reason);
    setFromdate(leave.fromdate);
    setTodate(leave.todate);
    setShowmodal(true);
  };

  const updateleave = (e) => {
    e.preventDefault();

    let updateleavedetails = {
      reason,
      fromdate,
      todate
    };

    axios
      .put(`${app}/update?id=${id}`,updateleavedetails)
      .then(() => {
        alert("Leave updated successfully");
        setShowmodal(false);
        show();   // refresh table
      })
      .catch(error => alert("error in update"));
  };

  const deleteLeave = (id) => {
    if (window.confirm("Are you sure you want to delete this leave?")) {
      axios
        .delete(`${app}/cancel/${id}`)
        .then((res) => {
          alert(res.data);
          setLeavedetails(prev =>
            prev.filter(leave => leave.id !== id)
          );
        })
        .catch(() => alert("Error while deleting leave"));
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="bg-primary text-dark text-center p-3 rounded">
        Leave Records
      </h3>

      <table className="table table-bordered border-success">
        <thead className="table-success">
          <tr>
            <th>Leave ID</th>
            <th>EID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Reason</th>
            <th>From Date</th>
            <th>To Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {leavedetails.length > 0 ? (
            leavedetails.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                <td>{leave.eid}</td>
                <td>{leave.firstname}</td>
                <td>{leave.lastname}</td>
                <td>{leave.reason}</td>
                <td>{leave.fromdate}</td>
                <td>{leave.todate}</td>
                <td>{leave.status}</td>
                <td>
                  <button
                    className="btn btn-warning me-2"
                    onClick={() => update(leave)}
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteLeave(leave.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="text-center">
                No Leave Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showmodal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Update Leave</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowmodal(false)}
                ></button>
              </div>

              <form onSubmit={updateleave}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label className="form-label">Reason</label>
                    <input
                      type="text"
                      className="form-control"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">From Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={fromdate}
                      onChange={(e) => setFromdate(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">To Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={todate}
                      onChange={(e) => setTodate(e.target.value)}
                    />
                  </div>

                </div>

                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">
                    Update
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowmodal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
