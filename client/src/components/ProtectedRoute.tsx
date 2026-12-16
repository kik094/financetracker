import { Navigate, Outlet } from "react-router";
import useCurrentUser from "../hooks/useCurrentUser";

const ProtectedRoute = () => {
  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
