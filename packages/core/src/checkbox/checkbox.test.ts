import { describe, expect, it } from "vitest";

import type { CheckboxGroupPart, CheckboxPart } from "./checkbox.ts";
import { checkboxGroupRecipe, checkboxRecipe } from "./checkbox.ts";
import { radioGroupRecipe } from "#src/radio-group/radio-group.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a checkbox, one by one, mixed or not. */
function classesOf(
  part: CheckboxPart,
  indeterminate?: boolean,
): readonly string[] {
  return checkboxRecipe({ indeterminate })[part].split(" ");
}

/** The classes of one part of a group of checkboxes, one by one. */
function groupClassesOf(part: CheckboxGroupPart): readonly string[] {
  return checkboxGroupRecipe()[part].split(" ");
}

/** What a word of a group wears inside one that is disabled as a whole, or busy. */
const OFF = "in-disabled:opacity-50 in-aria-disabled:opacity-50";

const EITHER = [false, true] as const;

describe("the recipe of a checkbox", () => {
  it("gives classes to each part, by the name Ark UI gives it, and to nothing else", () => {
    expect(Object.keys(checkboxRecipe())).toStrictEqual([
      "root",
      "hiddenInput",
      "control",
      "indicator",
      "text",
      "label",
      "helperText",
      "errorText",
    ]);
  });

  it("is not mixed when nothing is said", () => {
    expect(checkboxRecipe()).toStrictEqual(
      checkboxRecipe({ indeterminate: false, labelHidden: false }),
    );
  });

  it.each(EITHER)(
    "mixed %s, hides its label from the eye alone, is as wide as what it shows, a square with no words, and keeps the others 10 px from the box",
    (indeterminate: boolean) => {
      const shown = checkboxRecipe({ indeterminate });
      const hidden = checkboxRecipe({ indeterminate, labelHidden: true });

      expect(hidden).toStrictEqual({
        ...shown,
        errorText: `${shown.errorText} ms-2.5`,
        helperText: `${shown.helperText} ms-2.5`,
        label: "sr-only",
        root: shown.root.replace(
          "gap-2.5",
          "min-h-8 w-fit px-2 pointer-coarse:min-h-11 pointer-coarse:px-3.5",
        ),
      });
    },
  );

  it.each(EITHER)(
    "mixed %s, makes the line a mark that the box reads the input's state from, 32 px tall at 14 px, and hides the input from the eye alone",
    (indeterminate: boolean) => {
      expect(classesOf("root", indeterminate)).toStrictEqual([
        "group",
        "relative",
        "flex",
        "cursor-pointer",
        "items-start",
        "has-disabled:pointer-events-none",
        "has-disabled:opacity-50",
        "has-aria-disabled:pointer-events-none",
        "has-aria-disabled:opacity-50",
        "py-1.5",
        "pointer-coarse:py-3",
        "text-sm",
        "gap-2.5",
      ]);
      expect(classesOf("hiddenInput", indeterminate)).toStrictEqual([
        "sr-only",
      ]);
    },
  );

  it("is the line of a choice of a radio group, and is dimmed for aria-disabled too, so that a busy one takes no pointer", () => {
    const [shared = ""] = radioGroupRecipe().item.split(" py-");
    const choice = shared.split(" ");

    expect(choice).toContain("relative");
    expect(classesOf("root")).toStrictEqual(expect.arrayContaining(choice));
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "has-aria-disabled:pointer-events-none",
        "has-aria-disabled:opacity-50",
      ]),
    );
  });

  it.each(EITHER)(
    "mixed %s, draws a box of 16 px with an edge of 1 px and a corner of 4 px, level with the first line",
    (indeterminate: boolean) => {
      expect(classesOf("control", indeterminate)).toStrictEqual(
        expect.arrayContaining([
          "mt-0.5",
          "flex",
          "size-4",
          "shrink-0",
          "items-center",
          "justify-center",
          "border",
          "rounded-xs",
        ]),
      );
    },
  );

  it.each(EITHER)(
    "mixed %s, shows the focus ring around the box for the keyboard, 2 px wide and 2 px away",
    (indeterminate: boolean) => {
      expect(classesOf("control", indeterminate)).toStrictEqual(
        expect.arrayContaining([
          "group-has-focus-visible:outline-2",
          "group-has-focus-visible:outline-offset-2",
          "group-has-focus-visible:outline-ring",
        ]),
      );
    },
  );

  it.each<[string, readonly string[]]>([
    ["empty", ["border-input", "bg-card"]],
    ["empty and hovered", ["group-hover:group-not-has-checked:bg-accent"]],
    [
      "checked",
      ["group-has-checked:border-transparent", "group-has-checked:bg-primary"],
    ],
    ["checked and hovered", ["group-hover:group-has-checked:bg-primary/90"]],
    [
      "invalid and empty",
      ["group-has-aria-invalid:group-not-has-checked:border-destructive"],
    ],
  ])(
    "%s, the box is drawn with %j",
    (_state: string, drawn: readonly string[]) => {
      expect(classesOf("control")).toStrictEqual(
        expect.arrayContaining([...drawn]),
      );
    },
  );

  it("reads that it is invalid from its own input alone: a group of checkboxes does not say so on its root", () => {
    expect(
      classesOf("control").filter((name: string) =>
        name.startsWith("in-aria-invalid:"),
      ),
    ).toStrictEqual([]);
  });

  it("mixed, fills the box as a checked one whatever its input holds, keeps its edge for forced colors, and is never edged as invalid", () => {
    expect(
      classesOf("control", true).filter((name: string) =>
        /(?:^|:)(?:bg|border)-/u.test(name),
      ),
    ).toStrictEqual([
      "border-transparent",
      "bg-primary",
      "group-hover:bg-primary/90",
    ]);
  });

  it("draws the mark in primary-foreground over the box and its edge, in the page only while the box is checked, or mixed", () => {
    expect(classesOf("indicator")).toStrictEqual([
      "size-4",
      "shrink-0",
      "text-primary-foreground",
      "hidden",
      "group-has-checked:block",
    ]);
    expect(classesOf("indicator", true)).toStrictEqual([
      "size-4",
      "shrink-0",
      "text-primary-foreground",
      "block",
    ]);
  });

  it("sets the label at weight 500, the description at 400 in muted-foreground and the error in destructive, 2 px apart, and breaks a word too long for a line", () => {
    expect(classesOf("text")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "gap-0.5",
    ]);
    expect(classesOf("label")).toStrictEqual(["font-medium", "wrap-anywhere"]);
    expect(classesOf("helperText")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-muted-foreground",
    ]);
    expect(classesOf("errorText")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-destructive",
    ]);
  });

  it("changes only the fill and the edge of the box over time, over 150 ms, and gives nothing under a press", () => {
    expect(classesOf("control")).toContain(
      "[transition:background-color_150ms,border-color_150ms]",
    );
    expect(
      Object.values(checkboxRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) => /active|scale|transition/u.test(name)),
    ).toStrictEqual(["[transition:background-color_150ms,border-color_150ms]"]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = checkboxRecipe();
    const placed = checkboxRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});

describe("the recipe of a group of checkboxes", () => {
  it("gives classes to each part, as a radio group names its own, and to nothing else", () => {
    expect(Object.keys(checkboxGroupRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "list",
      "errorText",
    ]);
  });

  it("shows its label when nothing is said", () => {
    expect(checkboxGroupRecipe()).toStrictEqual(
      checkboxGroupRecipe({ labelHidden: false }),
    );
  });

  it("draws the words of the group as a text field draws its own, each dimmed in a group that is disabled, or busy", () => {
    const field = textFieldRecipe();
    const group = checkboxGroupRecipe();

    expect(group.text).toBe(field.text);
    expect(group.label).toBe(`${field.label} ${OFF}`);
    expect(group.helperText).toBe(`${field.helperText} ${OFF}`);
    expect(group.errorText).toBe(`${field.errorText} ${OFF}`);
  });

  it("is the column of a radio group, 6 px apart at 14 px and never wider than its place, with nothing between its checkboxes", () => {
    expect(checkboxGroupRecipe().root).toBe(radioGroupRecipe().root);
    expect(groupClassesOf("root")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "gap-1.5",
      "text-sm",
    ]);
    expect(groupClassesOf("list")).toStrictEqual(["grid"]);
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = checkboxGroupRecipe();
    const hidden = checkboxGroupRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = checkboxGroupRecipe();
    const placed = checkboxGroupRecipe({ classNames: { root: "ps-6.5" } });

    expect(placed.root).toBe(`${plain.root} ps-6.5`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
