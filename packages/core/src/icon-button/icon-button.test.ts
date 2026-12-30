import { describe, expect, it } from "vitest";

import type { IconButtonSize, IconButtonVariant } from "./icon-button.ts";
import { buttonRecipe } from "#src/button/button.ts";
import { iconButtonRecipe } from "./icon-button.ts";

/** The classes of `iconButtonRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof iconButtonRecipe>[0],
): readonly string[] {
  return iconButtonRecipe(props).split(" ");
}

/** The classes of `classes` that draw a color: a fill, a text or an edge, at rest and hovered. */
function colorsOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) =>
    /^(?:hover:)?(?:bg|text|border)-(?!center|sm|base)[a-z]/u.test(name),
  );
}

const VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "active",
  "success",
  "warning",
] as const;

describe("the recipe of an icon button", () => {
  it("is ghost and md when nothing is chosen", () => {
    expect(iconButtonRecipe()).toBe(
      iconButtonRecipe({ size: "md", variant: "ghost" }),
    );
  });

  it.each(VARIANTS)(
    "%s is drawn, and hovers, as the button of that variant is",
    (variant: IconButtonVariant) => {
      expect(colorsOf(classesOf({ variant }))).toStrictEqual(
        colorsOf(buttonRecipe({ variant }).split(" ")),
      );
      expect(colorsOf(classesOf({ variant }))).not.toHaveLength(0);
    },
  );

  it.each<[IconButtonSize, readonly string[]]>([
    ["xs", ["size-7", "rounded-sm", "pointer-coarse:size-11"]],
    ["sm", ["size-8", "rounded-md", "pointer-coarse:size-11"]],
    ["compact", ["size-9", "rounded-md", "pointer-coarse:size-11"]],
    ["md", ["size-10", "rounded-lg", "pointer-coarse:size-11"]],
    ["lg", ["size-12", "rounded-xl"]],
  ])(
    "%s is a square with the corner of its height, 44 px at least on a coarse pointer: %j",
    (size: IconButtonSize, drawn: readonly string[]) => {
      expect(
        classesOf({ size }).filter((name: string) =>
          /(?:^|:)size-|^rounded-/u.test(name),
        ),
      ).toStrictEqual([...drawn]);
    },
  );

  it("never stretches or shrinks in a row, and holds its icon in the middle", () => {
    expect(classesOf({})).toStrictEqual(
      expect.arrayContaining([
        "shrink-0",
        "inline-flex",
        "items-center",
        "justify-center",
      ]),
    );
  });

  it("shows as disabled for the attribute and for aria-disabled, and gives under a press only when it can be pressed", () => {
    const classes = classesOf({});

    expect(classes).toContain("disabled:opacity-50");
    expect(classes).toContain("disabled:pointer-events-none");
    expect(classes).toContain("aria-disabled:opacity-50");
    expect(classes).toContain("motion-safe:not-aria-disabled:active:scale-97");
  });

  it("shows the focus ring for the keyboard, 2 px wide and 2 px away", () => {
    const classes = classesOf({});

    expect(classes).toContain("focus-visible:outline-2");
    expect(classes).toContain("focus-visible:outline-offset-2");
    expect(classes).toContain("focus-visible:outline-ring");
  });

  it("adds the caller's classes after its own", () => {
    expect(iconButtonRecipe({ className: "ms-auto" })).toBe(
      `${iconButtonRecipe()} ms-auto`,
    );
  });
});
