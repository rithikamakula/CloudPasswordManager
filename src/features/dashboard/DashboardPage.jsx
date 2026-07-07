import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import IconCircleButton from "../../components/common/IconCircleButton/IconCircleButton";
import SearchBar from "../../components/common/SearchBar/SearchBar";
import CategoryCard from "../../components/common/CategoryCard/CategoryCard";
import VaultCard from "../../components/common/VaultCard/VaultCard";
import { BellIcon, BrowserIcon, MobileIcon, PaymentIcon } from "../../components/common/icons";
import HealthScoreRing from "./HealthScoreRing";
import { mockVaults, mockCategoryCounts, mockHealthScore } from "../../data/mockVaults";
import styles from "./DashboardPage.module.css";

/**
 * DashboardPage
 * ---------------------------------------------------------------------------
 * VIEW — built from the Figma "Homea" frame: dark hero (greeting, health
 * score ring) + a bottom sheet (search, category tiles, recently used).
 *
 * Data currently comes from `data/mockVaults.js`. When the backend exists,
 * replace the mock import with a `vaultService.getVaults()` call in a
 * `useEffect` — VaultCard/CategoryCard already expect this exact shape.
 * ---------------------------------------------------------------------------
 */
export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // "Recently Used" shows the two most recent vaults (mocked as the first two here).
  const recentVaults = useMemo(() => mockVaults.slice(0, 2), []);

  const categories = [
    { key: "Browser", label: "Browser", icon: <BrowserIcon />, count: mockCategoryCounts.Browser },
    { key: "Mobile App", label: "Mobile App", icon: <MobileIcon />, count: mockCategoryCounts["Mobile App"] },
    { key: "Payment", label: "Payment", icon: <PaymentIcon />, count: mockCategoryCounts.Payment },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.greeting}>Hello 👋</p>
            <p className={styles.subGreeting}>Welcome back again!</p>
          </div>
          <IconCircleButton
            icon={<BellIcon />}
            showBadge
            ariaLabel="Notifications"
            onClick={() => {}}
          />
        </div>

        <HealthScoreRing score={mockHealthScore} />
      </div>

      <div className={styles.sheet}>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search your vaults"
        />

        <div className={styles.categoryRow}>
          {categories.map((category) => (
            <CategoryCard
              key={category.key}
              icon={category.icon}
              label={category.label}
              count={category.count}
              onClick={() => navigate(`/vaults?category=${encodeURIComponent(category.key)}`)}
            />
          ))}
        </div>

        <div>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTitle}>Recently Used</span>
            <button
              type="button"
              className={styles.sectionLink}
              onClick={() => navigate("/vaults")}
            >
              See More
            </button>
          </div>

          <div className={styles.vaultList} style={{ marginTop: 16 }}>
            {recentVaults.map((vault) => (
              <VaultCard key={vault.id} vault={vault} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
