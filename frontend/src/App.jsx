import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Transactions from "./pages/Transactions";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Balance from "./pages/Balance";
import Loan from "./pages/Loan";
import LoanForm from "./pages/LoanForm";
import AdminLoans from "./pages/AdminLoans";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Profile from "./pages/Profile";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/loans"
          element={
            <ProtectedRoute role="admin">
              <AdminLoans />
            </ProtectedRoute>
          }
        />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/deposit" element={<Deposit />} />
        <Route path="/withdraw" element={<Withdraw />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/loan" element={<Loan />} />
        <Route path="/loan/apply" element={<LoanForm />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Chatbot />
      <Footer />
      <ToastContainer />
      {user && user.role === "customer" && <MusicPlayer />}
    </>
  );
}

export default App;
