import { useState } from "react";
import InputField from "../../components/common/InputField/InputField";
import Checkbox from "../../components/common/Checkbox/Checkbox";
import Button from "../../components/common/Button/Button";
import { useAuthContext } from "../../context/AuthContext";
import styles from "./LoginPage.module.css"; // shared layout: identical card/form styling

/**
 * SignupForm
 * ---------------------------------------------------------------------------
 * VIEW — mirrors LoginForm's structure exactly: local field state + client
 * validation here, actual account creation delegated to AuthContext
 * (Controller) -> authService.register (Model).
 *
 * @param {() => void} onSignupSuccess
 */
export default function SignupForm({ onSignupSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const { register, isLoading, error: serverError } = useAuthContext();

  function validate() {
    const errors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) errors.name = "Full name is required.";

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 8) {
      errors.password = "Use at least 8 characters.";
    }

    if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!agreedToTerms) {
      errors.terms = "You must agree to the Terms to continue.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    const result = await register({ name, email, password });
    if (result.success) {
      onSignupSuccess?.();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <InputField
        label="Full name"
        type="text"
        name="name"
        placeholder="Jane Doe"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={fieldErrors.name}
      />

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
        placeholder="At least 8 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={fieldErrors.password}
      />

      <InputField
        label="Confirm password"
        type="password"
        name="confirmPassword"
        placeholder="Re-enter your password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={fieldErrors.confirmPassword}
      />

      <div className={styles.optionsRow}>
        <Checkbox
          checked={agreedToTerms}
          onChange={setAgreedToTerms}
          label="I agree to the Terms & Privacy Policy"
        />
      </div>
      {fieldErrors.terms && <p className={styles.serverError}>{fieldErrors.terms}</p>}

      {serverError && <p className={styles.serverError}>{serverError}</p>}

      <Button type="submit" isLoading={isLoading}>
        Create account
      </Button>
    </form>
  );
}
