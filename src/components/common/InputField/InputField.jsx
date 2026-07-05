import { useState } from "react";
import styles from "./InputField.module.css";

/**
 * InputField
 * ---------------------------------------------------------------------------
 * Purely presentational, controlled input. Business/validation logic stays
 * in the parent form (e.g. LoginForm) — this component only renders state
 * that is passed to it via props.
 *
 * @param {string} label - field label shown above the input
 * @param {string} type - "text" | "email" | "password"
 * @param {string} name - form field name
 * @param {string} value - controlled value
 * @param {(e: Event) => void} onChange - change handler
 * @param {string} placeholder
 * @param {React.ReactNode} icon - optional leading icon
 * @param {string} error - validation error message (shown if present)
 */
export default function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon,
  error,
}) {
  const [isFocused, setIsFocused] = useState(false);
  // Only relevant for password fields: lets the user reveal the value.
  const [isRevealed, setIsRevealed] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && isRevealed ? "text" : type;

  const rowClassName = [
    styles.inputRow,
    isFocused ? styles.focused : "",
    error ? styles.error : "",
  ].join(" ");

  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      <div className={rowClassName}>
        {icon && <span className={styles.icon}>{icon}</span>}

        <input
          id={name}
          name={name}
          type={resolvedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={styles.input}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoComplete={isPassword ? "current-password" : "email"}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.toggleVisibility}
            onClick={() => setIsRevealed((prev) => !prev)}
            tabIndex={-1}
          >
            {isRevealed ? "Hide" : "View"}
          </button>
        )}
      </div>

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
