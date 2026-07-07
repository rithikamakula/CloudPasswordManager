/**
 * authService.js
 * ---------------------------------------------------------------------------
 * MODEL LAYER — the only place in the frontend that knows about the
 * Spring Boot authentication API. Components and hooks never call fetch()
 * directly; they call functions exported from here.
 *
 * Expected backend contract (Spring Boot, MVC):
 *   POST /api/auth/login
 *     body:    { email: string, password: string }
 *     success: 200 { token: string, expiresIn: number, user: {...} }
 *     failure: 401 { message: string }
 *
 * SECURITY NOTE:
 * A JWT stored in localStorage is readable by any script on the page
 * (XSS risk). For production, prefer having the Spring Boot backend set
 * the JWT as an HttpOnly, Secure, SameSite=Strict cookie, so JavaScript
 * never touches the raw token. The storage helpers below are written so
 * that swap only requires editing THIS file — no component changes needed.
 * ---------------------------------------------------------------------------
 */

// Base URL should come from an environment variable in real deployments,
// e.g. import.meta.env.VITE_API_BASE_URL (Vite) or process.env (CRA).
const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || "http://localhost:8080/api";

const TOKEN_STORAGE_KEY = "cpm_auth_token";

/**
 * Calls the Spring Boot login endpoint.
 *
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ token: string, user: object }>}
 * @throws {Error} with a user-facing message on failure
 */
export async function login({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    // Try to surface the backend's error message; fall back to a generic one.
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || "Invalid email or password.");
  }

  return response.json(); // { token, user, expiresIn }
}

/**
 * Calls the Spring Boot registration endpoint.
 *
 * Expected contract:
 *   POST /api/auth/register
 *     body:    { name: string, email: string, password: string }
 *     success: 201 { token: string, user: {...} }
 *     failure: 400/409 { message: string }
 *
 * @param {{ name: string, email: string, password: string }} details
 * @returns {Promise<{ token: string, user: object }>}
 * @throws {Error} with a user-facing message on failure
 */
export async function register({ name, email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || "Could not create your account.");
  }

  return response.json(); // { token, user }
}

/**
 * Persists the JWT so subsequent requests can be authenticated.
 * `remember` controls persistence lifetime:
 *  - true  -> localStorage (survives browser restarts)
 *  - false -> sessionStorage (cleared when the tab closes)
 */
export function storeToken(token, remember) {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(TOKEN_STORAGE_KEY, token);
}

export function getStoredToken() {
  return (
    localStorage.getItem(TOKEN_STORAGE_KEY) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY)
  );
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}
