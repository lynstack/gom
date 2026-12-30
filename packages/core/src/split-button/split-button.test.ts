import type { SplitButtonPart, SplitButtonVariant } from "./split-button.ts";
import { describe, expect, it } from "vitest";

import { buttonRecipe } from "#src/button/button.ts";
import { splitButtonRecipe } from "./split-button.ts";

/** The classes of `part` of `splitButtonRecipe(props)`, one by one. */
function classesOf(
  part: SplitButtonPart,
  props?: Parameters<typeof splitButtonRecipe>[0],
): readonly string[] {
  return splitButtonRecipe(props)[part].split(" ");
}

/** The classes of `names` that round a corner. */
function corners(names: readonly string[]): readonly string[] {
  return names.filter((name: string) => name.startsWith("rounded-"));
}

/** The classes of `names` that hold while the menu or the popover is open, without their variant. */
function whileOpen(names: readonly string[]): readonly string[] {
  return names
    .filter((name: string) => name.startsWith("aria-expanded:"))
    .map((name: string) => name.replace("aria-expanded:", ""));
}

/** The classes of `names` that hold while the pointer is over the part, without their variant. */
function whileHovered(names: readonly string[]): readonly string[] {
  return names
    .filter((name: string) => name.startsWith("hover:"))
    .map((name: string) => name.replace("hover:", ""));
}

/** What a size gives each part: the corners of the first button, the arrow, and the corners and the width of the second. */
interface Measured {
  readonly action: string;
  readonly arrow: string;
  readonly end: string;
}

const VARIANTS: readonly SplitButtonVariant[] = [
  "outline",
  "primary",
  "secondary",
];

describe("the recipe of a split button", () => {
  it("is secondary and md when nothing is chosen", () => {
    expect(splitButtonRecipe()).toStrictEqual(
      splitButtonRecipe({ size: "md", variant: "secondary" }),
    );
  });

  it.each(["sm", "compact", "md"] as const)(
    "gives the main action of size %s all that a button of that size has, but its corners",
    (size: "compact" | "md" | "sm") => {
      const button = buttonRecipe({ size }).split(" ");

      expect(classesOf("actionTrigger", { size })).toStrictEqual(
        expect.arrayContaining(
          button.filter((name: string) => !corners(button).includes(name)),
        ),
      );
    },
  );

  it.each([
    [
      "sm",
      { action: "rounded-s-md", arrow: "size-4", end: "rounded-e-md w-8" },
    ],
    [
      "compact",
      { action: "rounded-s-md", arrow: "size-4", end: "rounded-e-md w-9" },
    ],
    [
      "md",
      { action: "rounded-s-lg", arrow: "size-5", end: "rounded-e-lg w-10" },
    ],
  ] as const)(
    "rounds only the outer corners in size %s",
    (size: "compact" | "md" | "sm", has: Measured) => {
      const [corner, width] = has.end.split(" ");

      expect(corners(classesOf("actionTrigger", { size }))).toStrictEqual([
        has.action,
      ]);
      expect(corners(classesOf("trigger", { size }))).toStrictEqual([corner]);
      expect(classesOf("trigger", { size })).toContain(width);
      expect(classesOf("indicator", { size })).toContain(has.arrow);
    },
  );

  it.each(VARIANTS)(
    "keeps the second button of %s hovered while it is open",
    (variant: SplitButtonVariant) => {
      const trigger = classesOf("trigger", { variant });

      expect(whileOpen(trigger)).not.toHaveLength(0);
      expect(whileOpen(trigger)).toStrictEqual(whileHovered(trigger));
    },
  );

  it("draws one line between the two in outline, and a gap between two fills", () => {
    const outline = classesOf("trigger", { variant: "outline" });

    expect(outline).toStrictEqual(
      expect.arrayContaining(["border-y", "border-e"]),
    );
    expect(outline).not.toContain("border");
    expect(classesOf("root", { variant: "outline" })).not.toContain("gap-px");
    expect(classesOf("root", { variant: "primary" })).toContain("gap-px");
    expect(classesOf("root", { variant: "secondary" })).toContain("gap-px");
  });

  it("lays the main action's focus ring over the button beside it, and over nothing else of the page", () => {
    expect(classesOf("actionTrigger")).toContain("focus-visible:z-1");
    expect(classesOf("root")).toContain("isolate");
  });

  it("adds an app's classes to a part", () => {
    expect(splitButtonRecipe({ classNames: { root: "w-full" } }).root).toMatch(
      / w-full$/u,
    );
  });
});
