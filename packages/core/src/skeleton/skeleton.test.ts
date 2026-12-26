import { describe, expect, it } from "vitest";

import type { SkeletonSize } from "./skeleton.ts";
import { skeletonRecipe } from "./skeleton.ts";

/** The classes of `skeletonRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof skeletonRecipe>[0],
): readonly string[] {
  return skeletonRecipe(props).split(" ");
}

/** Those of `classes` that set a corner. */
function cornersOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) => name.startsWith("rounded"));
}

/** Those of `classes` that set a height, under either pointer. */
function heightsOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) => /(?:^|:)(?:min-)?h-/u.test(name));
}

const SIZES = ["none", "sm", "md", "lg"] as const;

describe("the recipe of a skeleton", () => {
  it("is a line when no shape is chosen, and has no size", () => {
    expect(skeletonRecipe()).toBe(
      skeletonRecipe({ shape: "line", size: "none" }),
    );
  });

  it("is a block in accent that pulses, whatever its shape", () => {
    for (const shape of ["line", "box", "pill"] as const) {
      expect(classesOf({ shape })).toStrictEqual(
        expect.arrayContaining(["block", "bg-accent", "animate-skeleton"]),
      );
    }
  });

  it("makes a line as tall as the line of its text, cut to a bar of 60% with a corner of 6 px", () => {
    const classes = classesOf({});

    expect(heightsOf(classes)).toStrictEqual(["h-lh"]);
    expect(classes).toContain(
      "[clip-path:inset(20%_0_round_var(--radius-sm))]",
    );
  });

  it("fills a line in the color of text in forced colors, where no edge could follow its bar", () => {
    expect(classesOf({})).toContain("forced-colors:bg-[CanvasText]");
    expect(
      classesOf({}).filter((name: string) => name.startsWith("border")),
    ).toStrictEqual([]);
  });

  it.each(["box", "pill"] as const)(
    "gives a %s an edge that is not seen, for forced colors to draw",
    (shape: "box" | "pill") => {
      expect(
        classesOf({ shape }).filter((name: string) =>
          name.startsWith("border"),
        ),
      ).toStrictEqual(["border", "border-transparent"]);
    },
  );

  it.each<[SkeletonSize, readonly string[]]>([
    ["none", []],
    ["sm", ["min-h-8", "pointer-coarse:min-h-11"]],
    ["md", ["min-h-10", "pointer-coarse:min-h-11"]],
    ["lg", ["min-h-12"]],
  ])(
    "makes a box of size %s as tall as %j at least",
    (size: SkeletonSize, heights: readonly string[]) => {
      expect(heightsOf(classesOf({ shape: "box", size }))).toStrictEqual(
        heights,
      );
      expect(heightsOf(classesOf({ shape: "pill", size }))).toStrictEqual(
        heights,
      );
    },
  );

  it("gives a box the corner of the control it stands for, and 10 px when it stands for none", () => {
    expect(
      SIZES.map((size: SkeletonSize) =>
        cornersOf(classesOf({ shape: "box", size })),
      ),
    ).toStrictEqual([
      ["rounded-lg"],
      ["rounded-md"],
      ["rounded-lg"],
      ["rounded-xl"],
    ]);
  });

  it("makes a pill round at any size", () => {
    expect(
      SIZES.map((size: SkeletonSize) =>
        cornersOf(classesOf({ shape: "pill", size })),
      ),
    ).toStrictEqual(SIZES.map(() => ["rounded-full"]));
  });

  it("sets no width: the caller gives it", () => {
    for (const shape of ["line", "box", "pill"] as const) {
      expect(
        classesOf({ shape }).filter((name: string) =>
          /(?:^|:)(?:w|size|min-w|max-w)-/u.test(name),
        ),
      ).toStrictEqual([]);
    }
  });

  it("adds the caller's classes after its own", () => {
    expect(skeletonRecipe({ className: "w-2/3" })).toBe(
      `${skeletonRecipe()} w-2/3`,
    );
  });
});
