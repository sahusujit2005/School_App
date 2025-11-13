import { Navigate } from "react-router-dom";
import authService from "../services/authService";

const ProtectedRoute = ({ children, allowedRoles }) => {
  console.log("ProtectedRoute rendered with allowedRoles:", allowedRoles);
  const isAuthenticated = authService.isAuthenticated();
  const userRole = authService.getUserRole();
  console.log("isAuthenticated:", isAuthenticated, "userRole:", userRole);

  if (!isAuthenticated) {
    console.log("User not authenticated, redirecting to login");
    // If not authenticated, redirect to login
    return <Navigate to="/login" replace />;
  }

  // If allowedRoles is specified and user role is not in allowedRoles, redirect to unauthorized
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    console.log("User role not allowed, redirecting to unauthorized");
    return <Navigate to="/unauthorized" replace />;
  }

  console.log("User authenticated and role allowed, rendering children");
  // If authenticated and role is allowed, render children
  return children;
};

export default ProtectedRoute;
