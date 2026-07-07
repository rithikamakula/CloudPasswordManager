import { useState } from "react";
import { SearchIcon } from "../icons";
import styles from "./SearchBar.module.css";

/**
 * SearchBar
 * ---------------------------------------------------------------------------
 * VIEW — controlled search input. Distinct component from InputField
 * because the Figma "Search your vaults" field uses a pill shape (16px
 * radius, no label) rather than the labeled form-field style.
 *
 * @param {string} value
 * @param {(value: string) => void} onChange
 * @param {string} placeholder
 */
export default function SearchBar({ value, onChange, placeholder = "Search your vaults" }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`${styles.searchBar} ${isFocused ? styles.focused : ""}`}>
      <span className={styles.icon}>
        <SearchIcon />
      </span>
      <input
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
}
