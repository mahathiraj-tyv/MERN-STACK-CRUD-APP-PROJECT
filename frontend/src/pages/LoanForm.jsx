import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function LoanForm() {
  const [form, setForm] = useState({
    amount: "",
    purpose: "",
    income: "",
    tenure: ""
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyLoan = async (e) => {
    e.preventDefault();

    try {
      await API.post("/loans/apply", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Loan request submitted successfully!");
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Apply for Loan</h3>

      <form onSubmit={applyLoan} className="card p-4">

        <input
          type="number"
          name="amount"
          placeholder="Loan Amount"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <select
          name="purpose"
          className="form-control mb-3"
          onChange={handleChange}
          required
        >
          <option value="">Select Purpose</option>
          <option>Home</option>
          <option>Education</option>
          <option>Personal</option>
        </select>

        <input
          type="number"
          name="income"
          placeholder="Monthly Income"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="tenure"
          placeholder="Tenure (months)"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary">Apply Loan</button>
      </form>
    </div>
  );
}

export default LoanForm;