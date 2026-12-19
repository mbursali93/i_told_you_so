import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout from "./layout";

describe("RootLayout", () => {
  it("declares the page language and renders the page in the body", () => {
    expect(renderToStaticMarkup(<RootLayout>page</RootLayout>)).toBe(
      '<html lang="en"><head></head><body>page</body></html>',
    );
  });
});
