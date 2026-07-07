import styles from "./IconCircleButton.module.css";

/**
 * IconCircleButton
 * ---------------------------------------------------------------------------
 * VIEW — a round icon button (used for the notification bell and the
 * back-arrow header buttons in the Figma design). Purely presentational.
 *
 * @param {React.ReactNode} icon
 * @param {() => void} onClick
 * @param {boolean} showBadge - shows a small notification dot (bell icon)
 * @param {string} ariaLabel
 */
export default function IconCircleButton({ icon, onClick, showBadge = false, ariaLabel }) {
  return (
    <button type="button" className={styles.button} onClick={onClick} aria-label={ariaLabel}>
      {icon}
      {showBadge && <span className={styles.badge} />}
    </button>
  );
}
