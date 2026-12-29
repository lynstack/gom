import { describe, expect, it } from "vitest";

import { progressBarRecipe } from "./progress-bar.ts";

describe("the recipe of a progress bar", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(progressBarRecipe())).toStrictEqual([
      "root",
      "range",
      "progress",
    ]);
  });

  it("is a round bar of 6 px in border, which cuts what stands before its start", () => {
    expect(progressBarRecipe().root.split(" ")).toStrictEqual(
      expect.arrayContaining([
        "h-1.5",
        "rounded-full",
        "bg-border",
        "overflow-hidden",
      ]),
    );
  });

  it("fills what is done in primary, and in muted-foreground when it is neutral", () => {
    expect(progressBarRecipe()).toStrictEqual(
      progressBarRecipe({ variant: "primary" }),
    );
    expect(progressBarRecipe().range.split(" ")).toContain("bg-primary");
    expect(
      progressBarRecipe({ variant: "neutral" }).range.split(" "),
    ).toContain("bg-muted-foreground");
  });

  it("has an edge and a fill of its own in forced colors, which drop both of its colors", () => {
    expect(progressBarRecipe().root.split(" ")).toContain(
      "forced-colors:outline-1",
    );
    expect(progressBarRecipe().range.split(" ")).toContain(
      "forced-colors:bg-[CanvasText]",
    );
  });

  it("lays the browser's own progress over the bar, where the eye does not see it", () => {
    expect(progressBarRecipe().progress).toBe(
      "absolute inset-0 size-full opacity-0",
    );
    expect(progressBarRecipe().root.split(" ")).toContain("relative");
  });

  it("sets no width, which is the app's", () => {
    expect(
      progressBarRecipe()
        .root.split(" ")
        .filter((name: string) => /(?:^|:)(?:min-|max-)?w-/u.test(name)),
    ).toStrictEqual([]);
    expect(
      progressBarRecipe({ classNames: { root: "w-40" } }).root.split(" "),
    ).toContain("w-40");
  });
});
