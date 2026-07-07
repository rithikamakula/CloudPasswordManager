/**
 * mockVaults.js
 * ---------------------------------------------------------------------------
 * TEMPORARY placeholder for vault data. Once the backend exists, replace
 * usages of this file with a real `services/vaultService.js` that calls
 * GET /api/vaults, and delete this file. Pages should only need to change
 * their data source (e.g. a `useEffect` fetch) — the VaultCard component
 * and UI already expect this exact shape, so no UI changes will be needed.
 * ---------------------------------------------------------------------------
 */

export const mockVaults = [
  {
    id: "1",
    name: "Netflix",
    username: "hello@designmonk.com",
    password: "N3tfl!xPass2026",
    category: "Browser",
    isFavourite: true,
  },
  {
    id: "2",
    name: "Messenger",
    username: "hello@designmonk.com",
    password: "Ch@tSecure99",
    category: "Mobile App",
    isFavourite: false,
  },
  {
    id: "3",
    name: "PayPal",
    username: "hello@designmonk.com",
    password: "P@yP4l_Guard",
    category: "Payment",
    isFavourite: true,
  },
  {
    id: "4",
    name: "GitHub",
    username: "hello@designmonk.com",
    password: "GitHub!2026Key",
    category: "Browser",
    isFavourite: false,
  },
  {
    id: "5",
    name: "Spotify",
    username: "hello@designmonk.com",
    password: "MusicVault#7",
    category: "Mobile App",
    isFavourite: false,
  },
];

export const mockCategoryCounts = {
  Browser: 18,
  "Mobile App": 12,
  Payment: 6,
};

export const mockHealthScore = 75;
