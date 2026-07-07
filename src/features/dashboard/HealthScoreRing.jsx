import styles from "./HealthScoreRing.module.css";

/**
 * HealthScoreRing
 * ---------------------------------------------------------------------------
 * VIEW — circular progress ring showing the vault "health score" (Figma:
 * a filled/empty ellipse pair reading "Health Score 75%"). Rebuilt as a
 * single SVG <circle> with stroke-dasharray so the fill amount is data-driven
 * instead of a static image.
 *
 * @param {number} score - 0-100
 */
export default function HealthScoreRing({ score = 0 }) {
  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(Math.max(score, 0), 100) / 100) * circumference;

  return (
    <div className={styles.wrap}>
      <svg className={styles.ring} viewBox="0 0 220 220">
        <defs>
          <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff2e9f" />
            <stop offset="100%" stopColor="#7b2fff" />
          </linearGradient>
        </defs>
        <circle className={styles.ringTrack} cx="110" cy="110" r={radius} />
        <circle
          className={styles.ringFill}
          cx="110"
          cy="110"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className={styles.label}>
        <span className={styles.labelTitle}>Health Score</span>
        <span className={styles.labelValue}>{score}%</span>
      </div>
    </div>
  );
}
