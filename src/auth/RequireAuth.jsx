import { Navigate, useLocation } from "react-router-dom";
import { isSignedIn } from "./session";

export default function RequireAuth({ children }) {
  const { pathname } = useLocation();
  if (isSignedIn()) return children;
  return <Navigate to="/login" replace state={{ from: pathname }} />;
}
