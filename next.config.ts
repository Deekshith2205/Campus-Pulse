import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Experimental ────────────────────────────────────────────────────────────
  experimental: {
    // Enable server actions (needed for form handling + auth)
    serverActions: {
      allowedOrigins: ["localhost:3000"],
    },
  },

  // ── Images ───────────────────────────────────────────────────────────────────
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },

  // ── Logging ──────────────────────────────────────────────────────────────────
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
