// No `import "server-only"` here: drizzle.config.ts loads this file outside Next.js, where it throws.
import { z } from "zod";

const postgresUrl = z.url({ protocol: /^postgres(ql)?$/ });

const envSchema = z.object({ DATABASE_URL: postgresUrl });

const testEnvSchema = z.object({
  TEST_DATABASE_URL: postgresUrl.refine(
    (url) => new URL(url).pathname.endsWith("_test"),
    "The test database name must end in _test",
  ),
});

export function readEnv(): z.infer<typeof envSchema> {
  return envSchema.parse(process.env);
}

export function readTestEnv(): z.infer<typeof testEnvSchema> {
  return testEnvSchema.parse(process.env);
}
