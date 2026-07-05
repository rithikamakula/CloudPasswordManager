import { useAuthContext } from "../../context/AuthContext";

/**
 * DashboardPage (stub)
 * ---------------------------------------------------------------------------
 * Placeholder for the Home/Dashboard screen from Figma (vault categories,
 * health score, recently used). Replace this with the real implementation
 * when we build that screen.
 */
export default function DashboardPage() {
  const { logout } = useAuthContext();

  return (
    <div style={{ padding: 32, color: "var(--color-text-primary)" }}>
      <h1>Dashboard (coming soon)</h1>
      <button onClick={logout}>Log out</button>
    </div>
  );
}
