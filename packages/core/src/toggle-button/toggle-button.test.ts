import { describe, expect, it } from "vitest";

import type { ToggleButtonSize } from "./toggle-button.ts";
import { buttonRecipe } from "#src/button/button.ts";
import { iconButtonRecipe } from "#src/icon-button/icon-button.ts";
import { toggleButtonRecipe } from "./toggle-button.ts";

/** The classes of `toggleButtonRecipe(props)`, one by one. */
function classesOf(
  props: Parameters<typeof toggleButtonRecipe>[0],
): readonly string[] {
  return toggleButtonRecipe(props).split(" ");
}

/** The classes of `classes` that measure a button: its height, its width, its room, its corner, its text. */
function measuresOf(classes: readonly string[]): readonly string[] {
  return classes.filter((name: string) =>
    /^(?:pointer-coarse:)?(?:min-h|size|gap|rounded|px|py|shrink)-|^text-(?:xs|sm|base)/u.test(
      name,
    ),
  );
}

const SIZES = ["xs", "sm", "compact", "md"] as const;

describe("the recipe of a toggle button", () => {
  it("is md, with its word, when nothing is chosen", () => {
    expect(toggleButtonRecipe()).toBe(
      toggleButtonRecipe({ labelHidden: false, size: "md" }),
    );
  });

  it("off, is drawn as a ghost button is: no fill, in muted-foreground, and the fill of accent under the pointer", () => {
    const classes = classesOf({});

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "border-transparent",
        "text-muted-foreground",
        "not-aria-pressed:hover:bg-accent",
        "not-aria-pressed:hover:text-accent-foreground",
      ]),
    );
    expect(
      classes.filter((name: string) => name.startsWith("bg-")),
    ).toStrictEqual([]);
  });

  it("on, has the tint of what holds under it, in primary, and does not change under the pointer", () => {
    const classes = classesOf({});

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "aria-pressed:bg-primary/10",
        "aria-pressed:text-primary",
      ]),
    );
    expect(
      classes.filter((name: string) => /(?:^|:)hover:/u.test(name)),
    ).toStrictEqual([
      "not-aria-pressed:hover:bg-accent",
      "not-aria-pressed:hover:text-accent-foreground",
    ]);
  });

  it("on, is filled with the system's color of what is selected in forced colors, which drops a tint", () => {
    expect(classesOf({})).toStrictEqual(
      expect.arrayContaining([
        "forced-colors:aria-pressed:bg-[Highlight]",
        "forced-colors:aria-pressed:text-[HighlightText]",
      ]),
    );
  });

  it.each(SIZES)(
    "%s with its word has the measures of the button of that size",
    (size: ToggleButtonSize) => {
      expect(measuresOf(classesOf({ size }))).toStrictEqual(
        measuresOf(buttonRecipe({ size }).split(" ")),
      );
      expect(measuresOf(classesOf({ size }))).not.toHaveLength(0);
    },
  );

  it.each(SIZES)(
    "%s with an icon alone is the square of the icon button of that size, which never shrinks",
    (size: ToggleButtonSize) => {
      const measures = measuresOf(classesOf({ labelHidden: true, size }));

      expect(measures).toStrictEqual(
        measuresOf(iconButtonRecipe({ size }).split(" ")),
      );
      expect(measures).toContain("shrink-0");
    },
  );

  it("holds its word in the middle, at weight 500", () => {
    expect(classesOf({})).toStrictEqual(
      expect.arrayContaining([
        "inline-flex",
        "items-center",
        "justify-center",
        "text-center",
        "font-medium",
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
    expect(toggleButtonRecipe({ className: "ms-auto" })).toBe(
      `${toggleButtonRecipe()} ms-auto`,
    );
  });
});
