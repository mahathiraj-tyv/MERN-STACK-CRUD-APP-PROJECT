import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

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

      toast.success("Loan request submitted!");
      navigate("/loan"); // ✅ go back to history page

    } catch (err) {
      console.log(err);
      toast.error("Failed to apply loan");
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

        {/* ✅ DROPDOWN FIXED */}
        <select
          name="tenure"
          className="form-control mb-3"
          onChange={handleChange}
          required
        >
          <option value="">Select Tenure</option>
          <option value="12">12 Months</option>
          <option value="24">24 Months</option>
          <option value="36">36 Months</option>
          <option value="60">60 Months</option>
        </select>

        <button className="btn btn-primary">Apply Loan</button>
      </form>
    </div>
  );
}

export default LoanForm;