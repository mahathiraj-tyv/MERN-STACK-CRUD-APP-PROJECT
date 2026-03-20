import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

  const user = JSON.parse(localStorage.getItem("user"));

  // Not logged in
  if (!user) {
    return <Navigate to="/" />;
  }

  // Role check
  if (role && user.role !== role) {
    return <h3 className="text-danger">Access Denied</h3>;
  }

  return children;
}

export default ProtectedRoute;