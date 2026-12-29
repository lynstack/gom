import { describe, expect, it } from "vitest";
import { kbdGroupRecipe, kbdRecipe } from "./kbd.ts";

const IN_TOOLTIP = "in-[[role=tooltip]]:";

describe("the recipe of a key", () => {
  it("is a square of 20 px that grows with its name, and never breaks it", () => {
    expect(kbdRecipe().split(" ")).toStrictEqual(
      expect.arrayContaining(["h-5", "min-w-5", "px-1", "whitespace-nowrap"]),
    );
  });

  it("stands up: its edge is 1 px wide, and 2 px under it", () => {
    expect(kbdRecipe().split(" ")).toStrictEqual(
      expect.arrayContaining([
        "border-x",
        "border-t",
        "border-b-2",
        "border-border",
      ]),
    );
  });

  it("takes the colors and the line of a tooltip inside one", () => {
    expect(
      kbdRecipe()
        .split(" ")
        .filter((name: string) => name.startsWith(IN_TOOLTIP))
        .map((name: string) => name.slice(IN_TOOLTIP.length)),
    ).toStrictEqual([
      "h-4.5",
      "min-w-4.5",
      "border-b",
      "border-transparent",
      "bg-background/20",
      "text-background",
    ]);
  });

  it("adds the caller's classes after its own", () => {
    expect(kbdRecipe({ className: "ms-2" })).toBe(`${kbdRecipe()} ms-2`);
  });
});

describe("the recipe of a group of keys", () => {
  it("puts them 4 px apart, and adds the caller's classes after its own", () => {
    expect(kbdGroupRecipe({ className: "ms-2" })).toBe(
      "inline-flex items-center gap-1 ms-2",
    );
  });
});
