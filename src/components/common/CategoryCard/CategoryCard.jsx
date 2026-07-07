import styles from "./CategoryCard.module.css";

/**
 * CategoryCard
 * ---------------------------------------------------------------------------
 * VIEW — one of the category tiles on the Dashboard ("Browser", "Mobile App",
 * "Payment" in the Figma design). Purely presentational; the parent decides
 * what happens on click (e.g. navigate to a filtered Vaults List).
 *
 * @param {React.ReactNode} icon
 * @param {string} label
 * @param {number} count
 * @param {() => void} onClick
 */
export default function CategoryCard({ icon, label, count, onClick }) {
  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <span className={styles.iconWrap}>{icon}</span>
      <div>
        <p className={styles.label}>{label}</p>
        <p className={styles.count}>{String(count).padStart(2, "0")} Password{count === 1 ? "" : "s"}</p>
      </div>
    </button>
  );
}
