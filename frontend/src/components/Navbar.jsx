import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      
      {/* LOGO */}
      <Link className="navbar-brand fw-bold" to="/">
        NeoBank
      </Link>

      {/* RIGHT SIDE BUTTONS */}
      <div className="ms-auto d-flex gap-2">

        {user?.role === "customer" && (
          <>
            <Link className="btn btn-outline-light" to="/dashboard">Dashboard</Link>
            <Link className="btn btn-outline-light" to="/transactions">Transactions</Link>
            <Link className="btn btn-outline-light" to="/loan">Loan</Link>
            <Link className="btn btn-outline-light" to="/profile">Profile</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link className="btn btn-light" to="/admin">Admin</Link>
            <Link className="btn btn-light" to="/admin/loans">Loans</Link>
          </>
        )}

        {/* LOGOUT BUTTON */}
        {user && (
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;