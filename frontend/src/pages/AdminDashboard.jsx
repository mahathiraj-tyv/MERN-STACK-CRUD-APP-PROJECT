import { useState, useEffect } from "react";
import API from "../services/api";
import "../styles/adminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Fetch all customers
  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data.filter((user) => user.role === "customer"));
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch all loans
  const fetchLoans = async () => {
    try {
      const res = await API.get("/loans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoans(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        await fetchUsers();
        await fetchLoans();
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Approve/Reject KYC
  const approveUser = async (id) => {
    await API.put(
      `/admin/approve/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    fetchUsers();
  };

  const rejectUser = async (id) => {
    await API.put(
      `/admin/reject/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    fetchUsers();
  };

  //approve and reject loan

  const approveLoan = async (id) => {
    await API.put(
      `/loans/approve/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    fetchLoans();
  };

  const rejectLoan = async (id) => {
    await API.put(
      `/loans/reject/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    fetchLoans();
  };

  // Mask functions
  const maskAadhaar = (aadhaar = "") =>
    aadhaar ? `XXXX XXXX ${aadhaar.slice(-4)}` : "N/A";

  const maskPan = (pan = "") =>
    pan ? `${pan.slice(0, 2)}XXXXX${pan.slice(-3)}` : "N/A";

  const totalCustomers = users.length;
  const pendingKyc = users.filter((u) => u.kycStatus === "pending").length;
  const totalLoans = loans.reduce((sum, l) => sum + l.amount, 0);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard container mt-5">
      {/* HERO BANNER */}
      <div className="hero-banner mb-4">
        <div className="hero-overlay">
          <h1>Admin Panel</h1>
          <p>Manage Customers, KYC & Loans</p>
        </div>
      </div>

      {/* METRICS */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="metric-card">
            <h4>Total Customers</h4>
            <p>{totalCustomers}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="metric-card">
            <h4>Pending KYC</h4>
            <p>{pendingKyc}</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="metric-card">
            <h4>Total Loans</h4>
            <p>₹{totalLoans}</p>
          </div>
        </div>
      </div>

      {/* CUSTOMERS TABLE */}
      <h4>Customers</h4>

      <input
        type="text"
        placeholder="Search customer..."
        className="form-control mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div
        className="table-responsive mb-4"
        style={{ maxHeight: "400px", overflowY: "auto" }}
      >
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Aadhaar</th>
              <th>PAN</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users
              .filter((user) =>
                (user.name + user.email)
                  .toLowerCase()
                  .includes(search.toLowerCase()),
              )
              .map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{maskAadhaar(user.aadhaar)}</td>
                  <td>{maskPan(user.pan)}</td>
                  <td>
                    <span
                      className={
                        user.kycStatus === "approved"
                          ? "text-success"
                          : user.kycStatus === "rejected"
                            ? "text-danger"
                            : "text-warning"
                      }
                    >
                      {user.kycStatus}
                    </span>
                  </td>
                  <td>
                    {user.kycStatus === "pending" && (
                      <>
                        <button
                          className="btn btn-success me-2"
                          onClick={() => approveUser(user._id)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => rejectUser(user._id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* LOANS TABLE */}
      <h4>Total Loans Applied</h4>
      <div
        className="table-responsive"
        style={{ maxHeight: "300px", overflowY: "auto" }}
      >
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>{loan.userId?.name || "N/A"}</td>
                <td>₹{loan.amount}</td>
                <td>
                  <span
                    className={
                      loan.status === "approved"
                        ? "text-success"
                        : loan.status === "rejected"
                          ? "text-danger"
                          : "text-warning"
                    }
                  >
                    {loan.status}
                  </span>
                </td>

                <td>
                  {loan.status === "pending" && (
                    <>
                      <button
                        className="btn btn-success me-2"
                        onClick={() => approveLoan(loan._id)}
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger"
                        onClick={() => rejectLoan(loan._id)}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
