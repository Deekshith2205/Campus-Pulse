// ──────────────────────────────────────────────────────────────────────────────
// CampusPulse AI — Site Config
// ──────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "CampusPulse AI",
  description:
    "An intelligent complaint management platform for educational institutions.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  version: process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0",

  // Pagination defaults
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
  },

  // File upload limits
  upload: {
    maxFileSizeMB: 10,
    allowedTypes: ["image/jpeg", "image/png", "image/webp", "application/pdf"],
    maxFiles: 5,
  },

  // Complaint config
  complaint: {
    maxTitleLength: 150,
    maxDescriptionLength: 2000,
  },

  // Auth
  auth: {
    sessionMaxAge: 30 * 24 * 60 * 60, // 30 days
    sessionUpdateAge: 24 * 60 * 60,   // 24 hours
  },
} as const;

export type SiteConfig = typeof siteConfig;
