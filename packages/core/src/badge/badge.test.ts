import { describe, expect, it } from "vitest";

import type { BadgeVariant } from "./badge.ts";
import { badgeRecipe } from "./badge.ts";

const VARIANTS = [
  "neutral",
  "primary",
  "success",
  "warning",
  "destructive",
] as const;

/** The classes of `badgeRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof badgeRecipe>[0],
): readonly string[] {
  return badgeRecipe(props).split(" ");
}

describe("the recipe of a badge", () => {
  it("is neutral when nothing is chosen", () => {
    expect(badgeRecipe()).toBe(badgeRecipe({ variant: "neutral" }));
  });

  it.each<[BadgeVariant, readonly string[]]>([
    ["neutral", ["text-foreground"]],
    ["primary", ["bg-primary/10", "text-primary"]],
    ["success", ["bg-success", "text-success-foreground"]],
    ["warning", ["bg-warning", "text-warning-foreground"]],
    ["destructive", ["bg-destructive/10", "text-destructive"]],
  ])(
    "%s is drawn with %j",
    (variant: BadgeVariant, drawn: readonly string[]) => {
      expect(
        classesOf({ variant }).filter((name: string) =>
          /^(?:bg|text)-/u.test(name),
        ),
      ).toStrictEqual(["text-xs/4.5", ...drawn]);
    },
  );

  it("gives neutral alone an edge that is seen, in the color of a line that marks no control", () => {
    const edges = VARIANTS.map((variant: BadgeVariant) =>
      classesOf({ variant }).filter((name: string) =>
        name.startsWith("border"),
      ),
    );

    expect(edges).toStrictEqual([
      ["border", "border-border"],
      ["border", "border-transparent"],
      ["border", "border-transparent"],
      ["border", "border-transparent"],
      ["border", "border-transparent"],
    ]);
  });

  it("outlined, gives each variant an edge in the color of its words, and neutral that of a control, and changes nothing else", () => {
    const outlined = VARIANTS.map((variant: BadgeVariant) =>
      classesOf({ outlined: true, variant }),
    );

    expect(
      outlined.map((classes: readonly string[]) =>
        classes.filter((name: string) => name.startsWith("border-")),
      ),
    ).toStrictEqual([
      ["border-input"],
      ["border-current"],
      ["border-current"],
      ["border-current"],
      ["border-current"],
    ]);
    expect(
      outlined.map((classes: readonly string[]) =>
        classes.filter((name: string) => !name.startsWith("border-")),
      ),
    ).toStrictEqual(
      VARIANTS.map((variant: BadgeVariant) =>
        classesOf({ variant }).filter(
          (name: string) => !name.startsWith("border-"),
        ),
      ),
    );
  });

  it("is a pill 24 px tall on one line, with text of 12 px on an 18 px line", () => {
    const classes = classesOf({});

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "rounded-full",
        "border",
        "py-0.5",
        "px-2",
        "text-xs/4.5",
        "font-medium",
      ]),
    );
  });

  it("keeps the width of a count, and puts an icon 4 px before the word", () => {
    const classes = classesOf({});

    expect(classes).toContain("tabular-nums");
    expect(classes).toContain("gap-1");
  });

  it("lets a long word wrap: nothing keeps it on one line or cuts it", () => {
    expect(
      classesOf({}).filter((name: string) =>
        /whitespace|truncate|overflow/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("adds the caller's classes after its own", () => {
    expect(badgeRecipe({ className: "ms-2" })).toBe(`${badgeRecipe()} ms-2`);
  });
});
