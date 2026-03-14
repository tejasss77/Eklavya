import { Navigate, useLocation } from "react-router-dom";
import { getStoredToken } from "@/lib/auth";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const token = getStoredToken();

  if (!token) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
