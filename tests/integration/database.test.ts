import postgres from "postgres";
import { afterAll, describe, expect, it } from "vitest";
import { readTestEnv } from "@/lib/env";

const sql = postgres(readTestEnv().TEST_DATABASE_URL);

afterAll(async () => {
  await sql.end();
});

describe("test database", () => {
  it("is the separate database for integration tests", async () => {
    const rows = await sql`SELECT current_database() AS name`;

    expect(rows).toEqual([{ name: "i_told_you_so_test" }]);
  });
});
