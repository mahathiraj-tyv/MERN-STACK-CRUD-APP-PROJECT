import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/dashboard.css"; 

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [loans, setLoans] = useState([]);

  // Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  // Fetch customer loans
  const fetchLoans = async () => {
    try {
      const res = await API.get(`/loans/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoans(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  return (
    <div className="mt-4 px-4">
      {/* HERO */}
      <div className="hero-banner">
        <div className="hero-overlay">
          <h1>NeoBank</h1>
          <p>Secure. Fast. Digital Banking.</p>
        </div>
      </div>

      {/* GREETING & ACCOUNT INFO */}
      <div className="account-card mt-4">
        <div className="account-header">
          <h3>
            {getGreeting()}, {user?.name} 👋
          </h3>
        </div>
        <div className="account-body">
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Aadhaar:</strong> XXXX XXXX {user?.aadhaar?.slice(-4)}
          </p>
          <p>
            <strong>PAN:</strong> {user?.pan?.slice(0, 2)}XXXXXX
            {user?.pan?.slice(-2)}
          </p>
        </div>
      </div>

      {/* ACTION CARDS */}
      <div className="row mt-4">
        <div className="col-md-6 col-lg-3">
          <div className="card-bank">
            <h4>💰 Balance</h4>
            <button
              className="btn btn-primary mt-2"
              onClick={() => navigate("/balance")}
            >
              View
            </button>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card-bank">
            <h4>➕ Deposit</h4>
            <button
              className="btn btn-success mt-2"
              onClick={() => navigate("/transactions")}
            >
              Deposit
            </button>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card-bank">
            <h4>➖ Withdraw</h4>
            <button
              className="btn btn-danger mt-2"
              onClick={() => navigate("/transactions")}
            >
              Withdraw
            </button>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card-bank">
            <h4>🏦 Loan</h4>
            <button
              className="btn btn-warning mt-2"
              onClick={() => navigate("/loan")}
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* CUSTOMER LOANS */}
      <h4 className="mt-5">Your Loan Requests</h4>
      {loans.length === 0 ? (
        <p>No loan requests yet.</p>
      ) : (
        <div className="row">
          {loans.map((loan) => (
            <div key={loan._id} className="col-md-4 mb-3">
              <div className="card-bank">
                <h5>₹{loan.amount}</h5>
                <p>
                  Status: <strong>{loan.status}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
