import SignupForm from "./SignupForm";
import styles from "./LoginPage.module.css"; // shared page layout/background

/**
 * SignupPage
 * ---------------------------------------------------------------------------
 * VIEW — top-level page, structurally identical to LoginPage (glow
 * background, card, header, footer) so the two screens feel like one
 * connected flow. Delegates form behavior to <SignupForm />.
 *
 * @param {() => void} onSignupSuccess - e.g. () => navigate("/dashboard")
 * @param {() => void} onGoToLogin - e.g. () => navigate("/login")
 */
export default function SignupPage({ onSignupSuccess, onGoToLogin }) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logoBadge} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="white" strokeWidth="1.6" />
              <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>Start securing your passwords today</p>
        </div>

        <SignupForm onSignupSuccess={onSignupSuccess} />

        <p className={styles.footer}>
          Already have an account?{" "}
          <button className={styles.footerLink} onClick={onGoToLogin}>
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
