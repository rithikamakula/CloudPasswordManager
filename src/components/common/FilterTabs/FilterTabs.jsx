import styles from "./FilterTabs.module.css";

/**
 * FilterTabs
 * ---------------------------------------------------------------------------
 * VIEW — horizontal pill tabs. Matches the "All / Recent / Favourite /
 * Last Edit" tabs on the Vaults List screen in Figma.
 *
 * @param {string[]} options
 * @param {string} active
 * @param {(option: string) => void} onChange
 */
export default function FilterTabs({ options, active, onChange }) {
  return (
    <div className={styles.tabs}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`${styles.tab} ${active === option ? styles.active : ""}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
