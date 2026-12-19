import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/integration/**/*.test.ts"],
    env: loadEnv(mode, import.meta.dirname, ["DATABASE_", "TEST_DATABASE_"]),
    // Test files share one database, so they must not run at the same time.
    fileParallelism: false,
  },
}));
