import { useState } from "react";
import { toast } from "react-toastify";
import API from "../services/api";

function Deposit() {
  const [amount, setAmount] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleDeposit = async () => {
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      return toast.error("Enter valid amount");
    }

    await API.post(
      "/transactions/deposit",
      { userId: user._id, amount: numericAmount },
      { headers: { Authorization: `Bearer ${token}`} },
    );

    toast.success("₹" + amount + " deposited successfully");
    setAmount("");
  };

  return (
    <div className="container mt-5">
      <h2>➕ Deposit Money</h2>

      <input
        type="number"  
        className="form-control mb-2"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button className="btn btn-success" onClick={handleDeposit}>
        Deposit
      </button>
    </div>
  );
}

export default Deposit;
