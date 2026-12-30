import { describe, expect, it } from "vitest";

import type { ButtonSize, ButtonVariant } from "./button.ts";
import { buttonRecipe } from "./button.ts";

/** The classes of `buttonRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof buttonRecipe>[0],
): readonly string[] {
  return buttonRecipe(props).split(" ");
}

/** The classes of a button of `variant` that fill it at rest. */
function fills(variant: ButtonVariant): readonly string[] {
  return classesOf({ variant }).filter((name: string) =>
    name.startsWith("bg-"),
  );
}

describe("the recipe of a button", () => {
  it("is secondary and md when nothing is chosen", () => {
    expect(buttonRecipe()).toBe(
      buttonRecipe({ size: "md", variant: "secondary" }),
    );
  });

  it.each<[ButtonVariant, readonly string[]]>([
    [
      "primary",
      ["bg-primary", "text-primary-foreground", "hover:bg-primary/90"],
    ],
    [
      "secondary",
      ["bg-secondary", "text-secondary-foreground", "hover:bg-accent"],
    ],
    ["outline", ["bg-card", "text-foreground", "hover:bg-accent"]],
    [
      "ghost",
      [
        "text-muted-foreground",
        "hover:bg-accent",
        "hover:text-accent-foreground",
      ],
    ],
    [
      "destructive",
      [
        "bg-destructive",
        "text-destructive-foreground",
        "hover:bg-destructive/90",
      ],
    ],
    ["destructive-ghost", ["text-destructive", "hover:bg-destructive/10"]],
    [
      "destructive-outline",
      [
        "bg-card",
        "text-destructive",
        "hover:bg-destructive",
        "hover:text-destructive-foreground",
      ],
    ],
    ["link", ["text-primary", "hover:bg-primary/10"]],
    ["active", ["bg-primary/10", "text-primary", "hover:bg-primary/15"]],
    [
      "success",
      ["bg-success", "text-success-foreground", "hover:bg-success/80"],
    ],
    [
      "warning",
      ["bg-warning", "text-warning-foreground", "hover:bg-warning/80"],
    ],
  ])(
    "%s is drawn, and hovers, with %j",
    (variant: ButtonVariant, drawn: readonly string[]) => {
      expect(classesOf({ variant })).toStrictEqual(
        expect.arrayContaining([...drawn]),
      );
    },
  );

  it("gives the two outlines alone an edge that is seen: one in the color of a control's edge, one in destructive", () => {
    const edges = (
      [
        "primary",
        "secondary",
        "outline",
        "ghost",
        "destructive",
        "destructive-ghost",
        "destructive-outline",
        "link",
        "active",
        "success",
        "warning",
      ] as const
    ).map((variant: ButtonVariant) =>
      classesOf({ variant }).filter((name: string) =>
        name.startsWith("border-"),
      ),
    );

    expect(edges).toStrictEqual([
      ["border-transparent"],
      ["border-transparent"],
      ["border-input"],
      ["border-transparent"],
      ["border-transparent"],
      ["border-transparent"],
      ["border-destructive"],
      ["border-transparent"],
      ["border-transparent"],
      ["border-transparent"],
      ["border-transparent"],
    ]);
  });

  it("draws the quiet destructive with no fill at rest, where destructive has one", () => {
    expect(fills("destructive-ghost")).toStrictEqual([]);
    expect(fills("destructive")).toStrictEqual(["bg-destructive"]);
  });

  it.each<[ButtonSize, readonly string[]]>([
    ["xs", ["min-h-7", "rounded-sm", "text-xs/4.5"]],
    ["sm", ["min-h-8", "rounded-md", "text-sm"]],
    ["compact", ["min-h-9", "rounded-md", "text-sm"]],
    ["md", ["min-h-10", "rounded-lg", "text-sm"]],
    ["lg", ["min-h-12", "rounded-xl", "text-base"]],
  ])(
    "%s has the least height, the corner and the text of %j",
    (size: ButtonSize, drawn: readonly string[]) => {
      expect(classesOf({ size })).toStrictEqual(
        expect.arrayContaining([...drawn]),
      );
    },
  );

  it.each<[ButtonSize, boolean]>([
    ["xs", true],
    ["sm", true],
    ["compact", true],
    ["md", true],
    ["lg", false],
  ])(
    "%s grows to 44 px on a coarse pointer: %s, and each is 44 px wide at least",
    (size: ButtonSize, grows: boolean) => {
      const classes = classesOf({ size });

      expect(classes.includes("pointer-coarse:min-h-11")).toBe(grows);
      expect(classes).toContain("pointer-coarse:min-w-11");
    },
  );

  it("shows as disabled for the attribute and for aria-disabled, and gives under a press only when it can be pressed", () => {
    const classes = classesOf({});

    expect(classes).toContain("disabled:opacity-50");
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
    expect(buttonRecipe({ className: "w-full" })).toBe(
      `${buttonRecipe()} w-full`,
    );
  });
});
