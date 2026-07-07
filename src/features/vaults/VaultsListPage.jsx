import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import IconCircleButton from "../../components/common/IconCircleButton/IconCircleButton";
import SearchBar from "../../components/common/SearchBar/SearchBar";
import FilterTabs from "../../components/common/FilterTabs/FilterTabs";
import VaultCard from "../../components/common/VaultCard/VaultCard";
import { BackArrowIcon } from "../../components/common/icons";
import { mockVaults } from "../../data/mockVaults";
import styles from "./VaultsListPage.module.css";

const FILTERS = ["All", "Recent", "Favourite", "Last Edit"];

/**
 * VaultsListPage
 * ---------------------------------------------------------------------------
 * VIEW — built from the Figma "Vaults List" frame: back-button header,
 * search, filter tabs, and a list of VaultCard (the same component used
 * in Dashboard's "Recently Used", now with edit/delete actions enabled
 * instead of the favourite star).
 *
 * Data currently comes from `data/mockVaults.js`; swap for a real
 * `vaultService.getVaults()` call once the backend exists.
 * ---------------------------------------------------------------------------
 */
export default function VaultsListPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");

  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [vaults, setVaults] = useState(mockVaults);

  const filteredVaults = useMemo(() => {
    let result = vaults;

    if (categoryFilter) {
      result = result.filter((v) => v.category === categoryFilter);
    }

    if (activeFilter === "Favourite") {
      result = result.filter((v) => v.isFavourite);
    }
    // "Recent" and "Last Edit" would sort by a real timestamp once the
    // backend provides one; left as "All" order for now with mock data.

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        (v) => v.name.toLowerCase().includes(term) || v.username.toLowerCase().includes(term)
      );
    }

    return result;
  }, [vaults, categoryFilter, activeFilter, searchTerm]);

  function handleEdit(id) {
    navigate(`/vaults/${id}/edit`);
  }

  function handleDelete(id) {
    // TODO: replace with vaultService.deleteVault(id) once backend exists.
    setVaults((prev) => prev.filter((v) => v.id !== id));
  }

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <span className={styles.backButton}>
          <IconCircleButton
            icon={<BackArrowIcon />}
            ariaLabel="Go back"
            onClick={() => navigate(-1)}
          />
        </span>
        <h1 className={styles.title}>My Vaults</h1>
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <FilterTabs options={FILTERS} active={activeFilter} onChange={setActiveFilter} />

      <div className={styles.list}>
        {filteredVaults.length === 0 ? (
          <p className={styles.emptyState}>No vaults match your search.</p>
        ) : (
          filteredVaults.map((vault) => (
            <VaultCard
              key={vault.id}
              vault={vault}
              showActions
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
