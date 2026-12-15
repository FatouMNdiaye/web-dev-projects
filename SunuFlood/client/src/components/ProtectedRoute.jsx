import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../utils/api";

// This component protects pages that require login (and optionally admin role).
function ProtectedRoute({ children, requireAdmin }) {
  const user = getCurrentUser();

 
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // If admin is required but user is not admin, go to home
  if (requireAdmin && user.role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
