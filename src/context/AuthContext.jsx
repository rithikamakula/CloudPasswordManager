import { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  login as loginRequest,
  register as registerRequest,
  storeToken,
  getStoredToken,
  clearStoredToken,
} from "../services/authService";

/**
 * AuthContext
 * ---------------------------------------------------------------------------
 * CONTROLLER LAYER (global scope) — unlike the local `useAuth` hook (which
 * only tracks a single in-flight login attempt), this context tracks
 * session state for the WHOLE app: is there a valid token right now, and
 * who is the current user. Wrap <App /> with <AuthProvider> once, and any
 * component can read `isAuthenticated` via `useAuthContext()`.
 * ---------------------------------------------------------------------------
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // If a token exists from a previous session, treat the user as
  // authenticated immediately (avoids a flash of "logged out" on refresh).
  const isAuthenticated = Boolean(token);

  const login = useCallback(async ({ email, password, remember }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loginRequest({ email, password });
      storeToken(response.token, remember);
      setToken(response.token);
      setUser(response.user ?? null);
      return { success: true };
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await registerRequest({ name, email, password });
      // Registration logs the user in immediately, same as a successful login.
      storeToken(response.token, true);
      setToken(response.token);
      setUser(response.user ?? null);
      return { success: true };
    } catch (err) {
      setError(err.message || "Could not create your account.");
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    token,
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuthContext
 * Convenience hook so components don't import `useContext` + `AuthContext`
 * separately. Throws early if used outside <AuthProvider> to catch setup
 * mistakes during development.
 */
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an <AuthProvider>");
  }
  return context;
}
