
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole: "admin" | "superadmin" | "taxauthority" | "individual";
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const { isAuthenticated, userRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }
  if (userRole?.toLowerCase() !== requiredRole.toLowerCase()) {
    switch (userRole?.toLowerCase()) {
      case "superadmin":
        return <Navigate to="/superadmin" />;
      case "admin":
        return <Navigate to="/admin" />;
      case "taxauthority":
        return <Navigate to="/tax" />;
      case "individual":
        return <Navigate to="/individual-dashboard" />;
      default:
        return <Navigate to="/" />;
    }
  }
  return <>{children}</>;
};

export default ProtectedRoute;
