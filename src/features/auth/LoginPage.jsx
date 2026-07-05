import LoginForm from "./LoginForm";
import styles from "./LoginPage.module.css";

/**
 * LoginPage
 * ---------------------------------------------------------------------------
 * VIEW — top-level page. Composes the layout (glow background, card, header,
 * footer) and delegates all form behavior to <LoginForm />. This component
 * should stay "dumb": it only wires up navigation callbacks.
 *
 * @param {() => void} onLoginSuccess - e.g. () => navigate("/dashboard")
 * @param {() => void} onForgotPassword - e.g. () => navigate("/forgot-password")
 * @param {() => void} onGoToSignup - e.g. () => navigate("/signup")
 */
export default function LoginPage({
  onLoginSuccess,
  onForgotPassword,
  onGoToSignup,
}) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logoBadge} aria-hidden="true">
            {/* Simple lock glyph placeholder — swap for the brand mark */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect
                x="5"
                y="11"
                width="14"
                height="9"
                rx="2"
                stroke="white"
                strokeWidth="1.6"
              />
              <path
                d="M8 11V8a4 4 0 1 1 8 0v3"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>
            Log in to access your secure vaults
          </p>
        </div>

        <LoginForm
          onLoginSuccess={onLoginSuccess}
          onForgotPassword={onForgotPassword}
        />

        <p className={styles.footer}>
          Don&apos;t have an account?{" "}
          <button className={styles.footerLink} onClick={onGoToSignup}>
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
