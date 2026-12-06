import { Navigate } from "react-router-dom";
import useAuth from "../context/useAuth";

function PublicOnlyRoute({ children }) {
  const { user, registrationPending } = useAuth();
  return user && !registrationPending ? (
    <Navigate to="/dashboard" replace />
  ) : (
    children
  );
}

export default PublicOnlyRoute;
