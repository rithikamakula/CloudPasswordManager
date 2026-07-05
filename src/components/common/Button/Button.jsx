import styles from "./Button.module.css";

/**
 * Button
 * ---------------------------------------------------------------------------
 * Purely presentational button. Contains NO business logic — it just renders
 * a styled <button> and forwards events/props. This keeps it reusable across
 * every feature (Login, Vaults, Create Vault, etc.).
 *
 * @param {"primary"|"ghost"} variant - visual style
 * @param {boolean} isLoading - shows a loading label and disables the button
 * @param {boolean} disabled - disables the button
 * @param {React.ReactNode} children - button label
 * @param {() => void} onClick - click handler (optional if type="submit")
 * @param {"button"|"submit"} type - HTML button type
 */
export default function Button({
  variant = "primary",
  isLoading = false,
  disabled = false,
  children,
  onClick,
  type = "button",
}) {
  const variantClass = variant === "ghost" ? styles.ghost : styles.primary;

  return (
    <button
      type={type}
      className={`${styles.button} ${variantClass}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? "Please wait..." : children}
    </button>
  );
}
