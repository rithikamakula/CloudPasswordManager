import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import LoginPage from "./features/auth/LoginPage";
import SignupPage from "./features/auth/SignupPage";
import ForgotPasswordPage from "./features/auth/ForgotPasswordPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import VaultsListPage from "./features/vaults/VaultsListPage";
import CreateVaultPage from "./features/vaults/CreateVaultPage";

/**
 * App.jsx
 * ---------------------------------------------------------------------------
 * Top-level route table. Public routes (login/signup/forgot-password) are
 * open; app routes (dashboard/vaults) are wrapped in <ProtectedRoute> so an
 * unauthenticated user is bounced back to /login.
 * ---------------------------------------------------------------------------
 */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/signup" element={<SignupRoute />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vaults"
            element={
              <ProtectedRoute>
                <VaultsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vaults/new"
            element={
              <ProtectedRoute>
                <CreateVaultPage />
              </ProtectedRoute>
            }
          />
          {/* TODO: give this its own EditVaultPage once we build that screen;
              reusing the Create Vault stub for now so the route resolves. */}
          <Route
            path="/vaults/:id/edit"
            element={
              <ProtectedRoute>
                <CreateVaultPage />
              </ProtectedRoute>
            }
          />

          {/* Default: send everyone to login; ProtectedRoute handles the
              already-authenticated case by letting /dashboard render. */}
          <Route path="*" element={<LoginRoute />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

/**
 * LoginRoute
 * ---------------------------------------------------------------------------
 * Small wrapper so LoginPage (a plain, router-agnostic component) can get
 * `navigate` from the router context and pass it down as plain callbacks.
 * This keeps LoginPage/LoginForm free of any react-router-dom import,
 * which makes them easier to test in isolation.
 */
function LoginRoute() {
  const navigate = useNavigate();

  return (
    <LoginPage
      onLoginSuccess={() => navigate("/dashboard")}
      onForgotPassword={() => navigate("/forgot-password")}
      onGoToSignup={() => navigate("/signup")}
    />
  );
}

/**
 * SignupRoute
 * Same pattern as LoginRoute — keeps SignupPage/SignupForm router-agnostic.
 */
function SignupRoute() {
  const navigate = useNavigate();

  return (
    <SignupPage
      onSignupSuccess={() => navigate("/dashboard")}
      onGoToLogin={() => navigate("/login")}
    />
  );
}
