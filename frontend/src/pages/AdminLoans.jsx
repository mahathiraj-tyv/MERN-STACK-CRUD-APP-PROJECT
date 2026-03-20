import { useEffect, useState } from "react";
import API from "../services/api";

function AdminLoans() {
  const [loans, setLoans] = useState([]);
  const token = localStorage.getItem("token");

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

  const approveLoan = async (id) => {
    await API.put(`/loans/approve/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchLoans();
  };

  const rejectLoan = async (id) => {
    await API.put(`/loans/reject/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchLoans();
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  return (
    <div className="container mt-5">
      <h2>All Loan Requests</h2>

      <div className="table-responsive mt-4">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Amount</th>
              <th>Purpose</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>{loan.userId?.name || "N/A"}</td>
                <td>₹{loan.amount}</td>
                <td>{loan.purpose}</td>
                <td>{loan.tenure} months</td>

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

export default AdminLoans;