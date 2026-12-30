import { describe, expect, it } from "vitest";
import { contrast } from "#src/color/color.ts";
import { qrCodeRecipe } from "./qr-code.ts";
import { readText } from "@gom/vitest-config/files";

/** What the stylesheet gives the color token `name`, as it is written. */
function colorOf(name: string): string {
  const value = new RegExp(`--color-${name}:\\s*(?<value>[^;]+);`, "u").exec(
    readText("packages/core/styles.css"),
  );
  return value?.groups?.["value"] ?? "";
}

/** The least contrast between the modules and their ground that scanners are made for. */
const SCANNED = 7;

describe("the recipe of a QR code", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(qrCodeRecipe())).toStrictEqual([
      "root",
      "frame",
      "pattern",
    ]);
  });

  it("is a square of 208 px when nothing is said, and of 96 px when small, which never stretches", () => {
    expect(qrCodeRecipe()).toStrictEqual(qrCodeRecipe({ size: "md" }));
    expect(qrCodeRecipe().root.split(" ")).toStrictEqual(
      expect.arrayContaining(["size-52", "shrink-0"]),
    );
    expect(qrCodeRecipe({ size: "sm" }).root.split(" ")).toContain("size-24");
  });

  it("is dark on light in colors that no theme sets, in forced colors too", () => {
    expect(qrCodeRecipe().root.split(" ")).toStrictEqual(
      expect.arrayContaining(["bg-qr", "forced-color-adjust-none"]),
    );
    expect(qrCodeRecipe().pattern).toBe("fill-qr-foreground");
    expect(
      contrast(colorOf("qr-foreground"), colorOf("qr")),
    ).toBeGreaterThanOrEqual(SCANNED);
  });

  it("smooths no edge, so that no light line stands between two modules", () => {
    expect(qrCodeRecipe().frame.split(" ")).toContain(
      "[shape-rendering:crispEdges]",
    );
  });

  it("adds the caller's classes to a part after its own", () => {
    expect(qrCodeRecipe({ classNames: { root: "mx-auto" } }).root).toBe(
      `${qrCodeRecipe().root} mx-auto`,
    );
  });
});
