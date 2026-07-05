import { useState } from "react";
import InputField from "../../components/common/InputField/InputField";
import Checkbox from "../../components/common/Checkbox/Checkbox";
import Button from "../../components/common/Button/Button";
import { useAuthContext } from "../../context/AuthContext";
import styles from "./LoginPage.module.css";

/**
 * LoginForm
 * ---------------------------------------------------------------------------
 * VIEW — owns only form field state and client-side validation.
 * Delegates the actual authentication call to the global AuthContext
 * (Controller), which in turn delegates the HTTP request to authService
 * (Model) and updates app-wide session state on success.
 *
 * @param {() => void} onLoginSuccess - called after a successful login,
 *   typically used by the parent to redirect (e.g. navigate("/dashboard")).
 * @param {() => void} onForgotPassword - navigates to the reset-password flow
 */
export default function LoginForm({ onLoginSuccess, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const { login, isLoading, error: serverError } = useAuthContext();

  /**
   * Simple client-side validation. Kept separate from submit so it's easy
   * to unit test in isolation.
   */
  function validate() {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    const result = await login({ email, password, remember });
    if (result.success) {
      onLoginSuccess?.();
    }
    // On failure, `serverError` from useAuth is already populated and
    // rendered below — no extra handling needed here.
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <InputField
        label="Email"
        type="email"
        name="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={fieldErrors.email}
      />

      <InputField
        label="Password"
        type="password"
        name="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErrors.password}
      />

      <div className={styles.optionsRow}>
        <Checkbox
          checked={remember}
          onChange={setRemember}
          label="Remember me"
        />
        <button
          type="button"
          className={styles.forgotLink}
          onClick={onForgotPassword}
        >
          Forgot password?
        </button>
      </div>

      {serverError && <p className={styles.serverError}>{serverError}</p>}

      <Button type="submit" isLoading={isLoading}>
        Log in
      </Button>
    </form>
  );
}
