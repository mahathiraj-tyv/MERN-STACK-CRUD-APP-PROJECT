import { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

function Withdraw() {
  const [amount, setAmount] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleWithdraw = async () => {
    await API.post("/transactions/withdraw",
      { userId: user._id, amount },
      { headers: { Authorization: token } }
    );

    toast.success("₹" + amount + " withdrawn successfully");
  };

  return (
    <div className="container mt-5">
      <h2>➖ Withdraw Money</h2>

      <input
        className="form-control mb-2"
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button className="btn btn-danger" onClick={handleWithdraw}>
        Withdraw
      </button>
    </div>
  );
}

export default Withdraw;