import { afterEach, describe, expect, it, vi } from "vitest";
import { readEnv, readTestEnv } from "./env";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("readEnv", () => {
  it("returns the database URL", () => {
    vi.stubEnv("DATABASE_URL", "postgres://localhost:5432/app");

    expect(readEnv()).toEqual({
      DATABASE_URL: "postgres://localhost:5432/app",
    });
  });

  it("rejects a missing database URL", () => {
    vi.stubEnv("DATABASE_URL", undefined);

    expect(() => readEnv()).toThrow("DATABASE_URL");
  });

  it("rejects a URL that is not for Postgres", () => {
    vi.stubEnv("DATABASE_URL", "https://localhost:5432/app");

    expect(() => readEnv()).toThrow("DATABASE_URL");
  });
});

describe("readTestEnv", () => {
  it("returns the URL of a database whose name ends in _test", () => {
    vi.stubEnv("TEST_DATABASE_URL", "postgres://localhost:5432/app_test");

    expect(readTestEnv()).toEqual({
      TEST_DATABASE_URL: "postgres://localhost:5432/app_test",
    });
  });

  it.each([
    "postgres://localhost:5432/app",
    "postgres://localhost:5432/app?schema=_test",
  ])("refuses %s because it is not a test database", (url) => {
    vi.stubEnv("TEST_DATABASE_URL", url);

    expect(() => readTestEnv()).toThrow("must end in _test");
  });
});
