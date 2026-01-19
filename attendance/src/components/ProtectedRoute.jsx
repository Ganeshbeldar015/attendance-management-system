import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Loader from "./Loader";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const { user, role, loading } = useContext(AuthContext);

  // While checking auth status
  if (loading) {
    return <Loader text="Authorizing user..." />;
  }

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role not allowed
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(role)
  ) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Authorized
  return children;
}
