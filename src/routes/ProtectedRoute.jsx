import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

/**
 * ProtectedRoute
 * ---------------------------------------------------------------------------
 * CONTROLLER — wraps any route that requires a logged-in user. If there's
 * no valid session, it redirects to /login instead of rendering the page.
 *
 * Usage in App.jsx:
 *   <Route path="/dashboard" element={
 *     <ProtectedRoute><DashboardPage /></ProtectedRoute>
 *   } />
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
