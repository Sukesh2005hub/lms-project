import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/authService";

function ProtectedRoute({ allowedRole, children }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (currentUser.role !== allowedRole) {
    const fallbackPath =
      currentUser.role === "admin"
        ? "/admin/dashboard"
        : "/student/dashboard";

    return <Navigate to={fallbackPath} replace />;
  }

  return children;
}

export default ProtectedRoute;
