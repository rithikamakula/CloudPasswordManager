import { useState, useCallback } from "react";
import { login as loginRequest, storeToken } from "../services/authService";

/**
 * useAuth
 * ---------------------------------------------------------------------------
 * CONTROLLER LAYER — sits between the View (LoginForm) and the Model
 * (authService). Owns loading/error state and decides what happens on
 * success or failure, so the View stays purely presentational.
 *
 * Usage:
 *   const { login, isLoading, error } = useAuth();
 *   await login({ email, password, remember });
 */
export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async ({ email, password, remember }) => {
    setIsLoading(true);
    setError(null);

    try {
      const { token } = await loginRequest({ email, password });
      storeToken(token, remember);
      return { success: true };
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { login, isLoading, error };
}
