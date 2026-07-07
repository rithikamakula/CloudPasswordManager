import { useState } from "react";
import { StarIcon, EyeIcon, EditIcon, DeleteIcon } from "../icons";
import styles from "./VaultCard.module.css";

/**
 * VaultCard
 * ---------------------------------------------------------------------------
 * VIEW — a single saved credential. This exact component is reused on the
 * Dashboard ("Recently Used") and the Vaults List, matching the Figma file
 * where both screens reference the same underlying component instance.
 *
 * Passwords render as masked dots by default; clicking the eye icon reveals
 * the real password ONLY while held/toggled — no password value is ever
 * logged or persisted here, this component just displays what it's given.
 *
 * @param {{ id, name, username, password, isFavourite }} vault
 * @param {boolean} showActions - shows edit/delete icons (Vaults List only)
 * @param {(id: string) => void} onToggleFavourite
 * @param {(id: string) => void} onEdit
 * @param {(id: string) => void} onDelete
 */
export default function VaultCard({ vault, showActions = false, onToggleFavourite, onEdit, onDelete }) {
  const [isRevealed, setIsRevealed] = useState(false);
  const initial = vault.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.iconBox}>{initial}</div>
        <div className={styles.info}>
          <p className={styles.name}>{vault.name}</p>
          <p className={styles.email}>{vault.username}</p>
          <div className={styles.passwordRow}>
            <span className={styles.dots}>
              {isRevealed ? vault.password : "●●●●●●●●●●●●"}
            </span>
            <button
              type="button"
              className={styles.eyeButton}
              onClick={() => setIsRevealed((prev) => !prev)}
              aria-label={isRevealed ? "Hide password" : "Show password"}
            >
              <EyeIcon />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        {!showActions && (
          <button
            type="button"
            className={`${styles.favouriteButton} ${vault.isFavourite ? styles.active : ""}`}
            onClick={() => onToggleFavourite?.(vault.id)}
            aria-label="Toggle favourite"
          >
            <StarIcon filled={vault.isFavourite} />
          </button>
        )}

        {showActions && (
          <>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => onEdit?.(vault.id)}
              aria-label="Edit vault"
            >
              <EditIcon />
            </button>
            <button
              type="button"
              className={`${styles.actionButton} ${styles.danger}`}
              onClick={() => onDelete?.(vault.id)}
              aria-label="Delete vault"
            >
              <DeleteIcon />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
