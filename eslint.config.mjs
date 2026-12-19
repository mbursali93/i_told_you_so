import vitest from "@vitest/eslint-plugin";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const TEST_FILES = ["**/*.test.{ts,tsx}", "**/*.contract.ts"];

const restrictImports = (regex, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ regex, message }] }],
});

export default defineConfig([
  globalIgnores([".next/", "out/", "coverage/", "drizzle/", "next-env.d.ts"]),
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  nextCoreWebVitals,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": true,
          "ts-ignore": true,
          "ts-nocheck": true,
          "ts-check": false,
        },
      ],
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
    },
  },
  {
    files: ["src/features/*/domain/**/*.ts"],
    ignores: TEST_FILES,
    rules: restrictImports(
      "^(?!\\./|@/lib/result$)",
      "Domain code may only import its own files and @/lib/result.",
    ),
  },
  {
    files: ["src/features/*/application/**/*.ts"],
    ignores: TEST_FILES,
    rules: restrictImports(
      "^(?!\\./|\\.\\./domain/|@/features/[^/]+/domain/|@/lib/(result|clock)$)",
      "Application code may only import the domain and shared ports.",
    ),
  },
  {
    files: ["src/features/*/infrastructure/**/*.ts"],
    ignores: TEST_FILES,
    rules: restrictImports(
      "^(next|react|react-dom)(/|$)|^@/(app|server|components)/|(^\\.\\.|^@/features/[^/]+)/(components/|actions$)",
      "Infrastructure code must not import the delivery layer.",
    ),
  },
  {
    files: [
      "src/app/**/*.{ts,tsx}",
      "src/components/**/*.{ts,tsx}",
      "src/features/*/components/**/*.{ts,tsx}",
      "src/features/*/actions.ts",
    ],
    ignores: TEST_FILES,
    rules: restrictImports(
      "/(application|infrastructure)/|^@/lib/db(/|$)|^(drizzle-orm|postgres)(/|$)",
      "Delivery code gets services from @/server/container and may only import domain types.",
    ),
  },
  {
    files: [...TEST_FILES, "tests/**/*.ts"],
    plugins: { vitest },
    rules: {
      "vitest/no-focused-tests": "error",
      "vitest/no-disabled-tests": "error",
      "vitest/expect-expect": "error",
      "vitest/no-conditional-expect": "error",
      "vitest/no-conditional-in-test": "error",
    },
  },
]);
