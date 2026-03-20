import { useState, useEffect } from "react";
import API from "../services/api";

function Balance() {
  const [balance, setBalance] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await API.get(`/transactions/${user._id}`, {
          headers: { Authorization: token }
        });

        console.log("Transactions:", res.data); // 👈 DEBUG

        let total = 0;

        res.data.forEach((t) => {
          if (t.type === "deposit") {
            total += Number(t.amount);
          } else if (t.type === "withdraw") {
            total -= Number(t.amount);
          }
        });

        setBalance(total);

      } catch (err) {
        console.log(err);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div className="container mt-5">
      <h2>💰 Your Balance</h2>
      <h3 className="text-success mt-3">₹ {balance}</h3>
    </div>
  );
}

export default Balance;