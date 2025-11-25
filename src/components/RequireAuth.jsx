import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireAuth({ children }) {
  const { user, authLoading } = useAuth();
  const loc = useLocation();
  if (authLoading) return <div className="p-8 text-white">Checking authentication...</div>;
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
}
