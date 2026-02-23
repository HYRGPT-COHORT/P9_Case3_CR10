import { Navigate } from "react-router-dom";
import useAuth from "../Context/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role) {
    const normalizedUserRole = user.userRole?.toUpperCase();
    const normalizedRequiredRole = role?.toUpperCase();

    if (normalizedUserRole !== normalizedRequiredRole) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
}
