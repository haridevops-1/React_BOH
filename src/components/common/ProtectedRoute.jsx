import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute component handles role-based access control.
 * If a user is not logged in or does not have the required role, they are redirected to Login.
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const userRole = localStorage.getItem("userRole");
  const authToken = localStorage.getItem("authToken");
  const loginTimestamp = localStorage.getItem("loginTimestamp");

  // --- BEGINNER FRIENDLY 30-MINUTE AUTO-LOGOUT LOGIC ---
  if (loginTimestamp) {
    const currentTime = Date.now();
    const thirtyMinutesInMs = 30 * 60 * 1000; // 30 mins * 60 secs * 1000 ms
    
    // Check if the time passed is more than 30 minutes
    if (currentTime - parseInt(loginTimestamp) > thirtyMinutesInMs) {
      localStorage.clear();
      alert("Your session has expired (30 minutes). Please login again.");
      return <Navigate to="/login" replace />;
    }
  }

  // 1. Check if user is logged in
  if (!userRole || !authToken) {
    return <Navigate to="/login" replace />;
  }

  // 2. Check if user has the required role
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }

  // 3. If everything is fine, render the children components
  return children;
};

export default ProtectedRoute;
