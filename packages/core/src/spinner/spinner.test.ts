import { describe, expect, it } from "vitest";

import type { SpinnerSize } from "./spinner.ts";
import { spinnerRecipe } from "./spinner.ts";

/** The classes of `spinnerRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof spinnerRecipe>[0],
): readonly string[] {
  return spinnerRecipe(props).split(" ");
}

describe("the recipe of a spinner", () => {
  it("is md when no size is chosen", () => {
    expect(spinnerRecipe()).toBe(spinnerRecipe({ size: "md" }));
  });

  it.each<[SpinnerSize, string]>([
    ["sm", "size-3.5"],
    ["md", "size-4"],
    ["lg", "size-5"],
  ])("of %s is a square of %s", (size: SpinnerSize, square: string) => {
    expect(
      classesOf({ size }).filter((name: string) =>
        /^(?:size|[hw])-/u.test(name),
      ),
    ).toStrictEqual([square]);
  });

  it("turns, and never shrinks in a row", () => {
    expect(classesOf({})).toStrictEqual(
      expect.arrayContaining(["animate-spinner", "shrink-0"]),
    );
  });

  it("names no color: the ring is drawn in that of the text around it", () => {
    expect(
      classesOf({}).filter((name: string) =>
        /^(?:bg|text|fill|stroke|border)-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("adds the caller's classes after its own", () => {
    expect(spinnerRecipe({ className: "ms-2" })).toBe(
      `${spinnerRecipe()} ms-2`,
    );
  });
});
