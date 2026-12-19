import { defineConfig } from "drizzle-kit";
import { readEnv } from "./src/lib/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: readEnv().DATABASE_URL },
});
