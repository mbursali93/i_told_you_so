import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Without these, `next dev` writes its own AGENTS.md. Our agent rules live in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
