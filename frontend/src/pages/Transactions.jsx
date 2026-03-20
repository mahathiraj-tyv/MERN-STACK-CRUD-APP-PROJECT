import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import API from "../services/api";

function Transactions() {
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [showPDF, setShowPDF] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // Fetch Transactions
  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions", { headers });
      setTransactions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Deposit
  const deposit = async () => {
    if (!amount || amount <= 0) return;

    try {
      await API.post(
        "/transactions/deposit",
        { amount: Number(amount) },
        { headers },
      );

      setAmount("");
      fetchTransactions();
    } catch (err) {
      console.log(err);
    }
  };

  // Withdraw
  const withdraw = async () => {
    if (!amount || amount <= 0) return;

    try {
      await API.post(
        "/transactions/withdraw",
        { amount: Number(amount) },
        { headers },
      );

      setAmount("");
      fetchTransactions();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

const downloadPDF = () => {
  const doc = new jsPDF();

  const user = JSON.parse(localStorage.getItem("user"));
  const accountNumber = "NB" + user._id.slice(-8).toUpperCase();

  // ===== HEADER =====
  doc.setFillColor(15, 23, 42);  
  doc.rect(0, 0, 210, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text("NeoBank", 20, 20);

  doc.setFontSize(10);
  doc.text("Smart Digital Banking", 20, 28);

  // ===== USER DETAILS =====
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);

  doc.text(`Name: ${user.name}`, 20, 50);
  doc.text(`Account No: ${accountNumber}`, 20, 58);
  doc.text(`Email: ${user.email}`, 20, 66);

  // ===== TABLE HEADER =====
  const startY = 80;

  doc.setFillColor(37, 99, 235);  
  doc.rect(20, startY - 8, 170, 10, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);

  doc.text("S.No", 22, startY);
  doc.text("Type", 45, startY);
  doc.text("Amount", 90, startY);
  doc.text("Date", 140, startY);

  // ===== TABLE ROWS =====
  doc.setTextColor(0, 0, 0);

  transactions.forEach((t, i) => {
    const y = startY + 10 + i * 10;

    doc.text(String(i + 1), 22, y);
    doc.text(t.type.toUpperCase(), 45, y);
    doc.text(`₹${t.amount}`, 90, y);
    doc.text(new Date(t.date).toLocaleDateString(), 140, y);
  });

  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);

  setPdfUrl(url);
  setShowPDF(true);
};

  return (
    <div className="container mt-5">
      <h2 className="mb-3">Transactions</h2>

      {/*  BUTTON */}
      <button className="btn btn-primary mb-3" onClick={downloadPDF}>
        View Statement
      </button>

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button className="btn btn-success me-2" onClick={deposit}>
        Deposit
      </button>

      <button className="btn btn-danger" onClick={withdraw}>
        Withdraw
      </button>

      <h4 className="mt-4">History</h4>

      <ul className="list-group">
        {transactions.map((t) => (
          <li
            key={t._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong
                className={
                  t.type === "deposit" ? "text-success" : "text-danger"
                }
              >
                {t.type === "deposit" ? "+" : "-"} ₹{t.amount}
              </strong>
              <div style={{ fontSize: "12px", color: "gray" }}>
                {t.type.toUpperCase()}
              </div>
            </div>

            <div style={{ fontSize: "12px", color: "gray" }}>
              {new Date(t.date).toLocaleDateString()}
            </div>
          </li>
        ))}
      </ul>

      {/*  CLEAN MODAL (FIXED FADED SCREEN ISSUE) */}
      {showPDF && (
        <>
          <div
            className="modal fade show"
            style={{ display: "block", background: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Statement Preview</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowPDF(false)}
                  ></button>
                </div>

                <div className="modal-body" style={{ height: "80vh" }}>
                  <iframe
                    src={pdfUrl}
                    width="100%"
                    height="100%"
                    title="PDF Preview"
                  ></iframe>
                </div>

                <div className="modal-footer">
                  <a
                    href={pdfUrl}
                    download="NeoBank_Statement.pdf"
                    className="btn btn-success"
                  >
                    Download
                  </a>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowPDF(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BACKDROP FIX */}
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </div>
  );
}

export default Transactions;
