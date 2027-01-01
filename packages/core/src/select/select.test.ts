import { describe, expect, it } from "vitest";

import type { SelectPart } from "./select.ts";
import { menuRecipe } from "#src/menu/menu.ts";
import { selectRecipe } from "./select.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a select, one by one. */
function classesOf(part: SelectPart): readonly string[] {
  return selectRecipe()[part].split(" ");
}

/**
 * Whether `name` gives its element a height, which would cut a mark above
 * a capital. The least height of one line, which a value keeps while it
 * is empty, cuts none.
 */
function givesHeight(name: string): boolean {
  return name !== "min-h-lh" && /(?:^|:)(?:h|min-h|max-h|size)-/u.test(name);
}

describe("the recipe of a select", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(selectRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "trigger",
      "valueText",
      "indicator",
      "positioner",
      "content",
      "itemGroup",
      "itemGroupLabel",
      "item",
      "itemText",
      "itemIndicator",
      "errorText",
    ]);
  });

  it("draws its words as a text field draws its own, so that the two stand in one row", () => {
    const select = selectRecipe();
    const field = textFieldRecipe();

    expect({
      errorText: select.errorText,
      helperText: select.helperText,
      label: select.label,
      text: select.text,
    }).toStrictEqual({
      errorText: field.errorText,
      helperText: field.helperText,
      label: field.label,
      text: field.text,
    });
  });

  it("is a column as a text field is, which takes the width it is given, and which a disabled option of its hidden select does not dim", () => {
    expect(classesOf("root")).toStrictEqual([
      "flex",
      "flex-col",
      "gap-1.5",
      "text-sm",
      "min-w-0",
      "has-[button:disabled]:opacity-50",
      "has-aria-disabled:opacity-50",
    ]);
    expect(textFieldRecipe().root.split(" ")).toStrictEqual(
      expect.arrayContaining(classesOf("root").slice(0, 4)),
    );
  });

  it("draws the trigger as the box of a text field: on card with an edge in input, 40 px tall by its line and its padding, with a corner of 12 px", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining([
        "border",
        "border-input",
        "bg-card",
        "text-foreground",
        "rounded-lg",
        "px-3",
        "py-1.75",
        "text-sm/6",
        "font-normal",
        "pointer-coarse:text-base/7",
      ]),
    );
  });

  it("gives the trigger and its value no height but that of one line, which the value keeps while it is empty", () => {
    expect(
      [...classesOf("trigger"), ...classesOf("valueText")].filter(
        (name: string) => givesHeight(name),
      ),
    ).toStrictEqual([]);
  });

  it("lays the trigger out as a row as wide as its column, its words at the start, 8 px between what it holds, with the cursor of what is pressed", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining([
        "flex",
        "w-full",
        "items-center",
        "gap-2",
        "text-start",
        "cursor-pointer",
        "disabled:cursor-default",
        "aria-disabled:cursor-default",
      ]),
    );
  });

  it("shows the focus ring on the trigger's edge, 2 px wide, for the keyboard alone", () => {
    expect(
      classesOf("trigger").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-1",
      "focus-visible:outline-ring",
    ]);
  });

  it("draws the edge of an invalid trigger in destructive, over 150 ms", () => {
    expect(classesOf("trigger")).toStrictEqual(
      expect.arrayContaining([
        "aria-invalid:border-destructive",
        "[transition:border-color_150ms]",
      ]),
    );
  });

  it("keeps the value on one line, cut with an ellipsis, and draws the placeholder in muted-foreground", () => {
    expect(classesOf("valueText")).toStrictEqual([
      "min-h-lh",
      "min-w-0",
      "flex-auto",
      "truncate",
      "in-data-placeholder-shown:text-muted-foreground",
    ]);
  });

  it("draws the arrow 16 px in muted-foreground, and leaves an icon of the app's to the app, as every component does", () => {
    expect(classesOf("indicator")).toStrictEqual([
      "size-4",
      "shrink-0",
      "text-muted-foreground",
    ]);
    expect(
      [...classesOf("trigger"), ...classesOf("item")].filter((name: string) =>
        name.includes("svg"),
      ),
    ).toStrictEqual([]);
  });

  it("places the list on the layer of what floats", () => {
    expect(classesOf("positioner")).toStrictEqual(["z-(--z-overlay)"]);
  });

  it("draws the list as a menu's: on popover with an edge in border and a shadow, a corner of 14 px, 4 px of room, and text at weight 500", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "bg-popover",
        "text-popover-foreground",
        "border",
        "border-border",
        "shadow-float",
        "rounded-xl",
        "p-1",
        "text-sm",
        "font-medium",
        "outline-none",
      ]),
    );
  });

  it("makes the list as wide as the trigger at least and 320 px at most, 288 px tall at most, within the room the screen leaves it, where it scrolls", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "min-w-(--reference-width)",
        "max-w-[min(20rem,var(--available-width))]",
        "max-h-[min(18rem,var(--available-height))]",
        "overflow-y-auto",
        "overscroll-contain",
      ]),
    );
  });

  it("lets the list appear and leave by its state, from where it is placed", () => {
    expect(
      classesOf("content").filter((name: string) =>
        /animate-|origin-/u.test(name),
      ),
    ).toStrictEqual([
      "origin-(--transform-origin)",
      "data-[state=closed]:animate-select-out",
      "data-[state=open]:animate-select-in",
    ]);
  });

  it("draws an option, a heading and the check as a menu draws its own", () => {
    const menu = menuRecipe();

    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining(
        menu.item
          .split(" ")
          .filter((name: string) => !name.startsWith("data-[state=open]:")),
      ),
    );
    expect(selectRecipe().itemGroupLabel).toBe(menu.itemGroupLabel);
    expect(selectRecipe().itemIndicator).toBe(menu.itemIndicator);
  });

  it("fills the option that has the focus with accent, in accent-foreground, and nothing else", () => {
    expect(
      classesOf("item").filter((name: string) => /bg-|text-/u.test(name)),
    ).toStrictEqual([
      "data-highlighted:bg-accent",
      "data-highlighted:text-accent-foreground",
    ]);
  });

  it("wraps a label too long for the list, and breaks a word with no space in it", () => {
    expect(classesOf("itemText")).toStrictEqual([
      "min-w-0",
      "flex-auto",
      "wrap-anywhere",
    ]);
  });

  it("gives a group of options no class of its own: its heading starts it", () => {
    expect(selectRecipe().itemGroup).toBe("");
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = selectRecipe();
    const hidden = selectRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it("shows its label when nothing is said", () => {
    expect(selectRecipe()).toStrictEqual(selectRecipe({ labelHidden: false }));
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = selectRecipe();
    const placed = selectRecipe({ classNames: { root: "w-40" } });

    expect(placed.root).toBe(`${plain.root} w-40`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });

  it("compact, makes the trigger 36 px tall by its line and its padding, with a corner of 10 px, 44 px on a coarse pointer, and changes nothing else", () => {
    const compact = selectRecipe({ size: "compact" });
    const plain = selectRecipe();

    expect(compact.trigger.split(" ")).toStrictEqual(
      expect.arrayContaining([
        "rounded-md",
        "py-1.25",
        "text-sm/6",
        "pointer-coarse:py-1.75",
        "pointer-coarse:text-base/7",
      ]),
    );
    expect({ ...compact, trigger: plain.trigger }).toStrictEqual(plain);
  });

  it("is 40 px tall when nothing is said", () => {
    expect(selectRecipe()).toStrictEqual(selectRecipe({ size: "md" }));
  });
});
