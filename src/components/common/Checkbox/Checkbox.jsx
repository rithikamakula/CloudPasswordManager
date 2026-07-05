import styles from "./Checkbox.module.css";

/**
 * Checkbox
 * ---------------------------------------------------------------------------
 * Purely presentational, controlled checkbox (e.g. "Remember me").
 *
 * @param {boolean} checked
 * @param {(checked: boolean) => void} onChange
 * @param {string} label
 */
export default function Checkbox({ checked, onChange, label }) {
  return (
    <label className={styles.wrapper}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ display: "none" }}
      />
      <span className={`${styles.box} ${checked ? styles.checked : ""}`}>
        {checked && (
          <svg className={styles.checkmark} viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8l3.5 3.5L13 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
