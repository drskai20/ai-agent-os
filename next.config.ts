import type { NextConfig } from "next";

const config: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  poweredByHeader: false,
  // Stop the dev server writing helper files into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
