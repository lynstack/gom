import type { ComboboxPart, ComboboxRecipeProps } from "./combobox.ts";
import { describe, expect, it } from "vitest";
import { comboboxRecipe } from "./combobox.ts";
import { selectRecipe } from "#src/select/select.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a combobox, one by one. */
function classesOf(
  part: ComboboxPart,
  options: ComboboxRecipeProps = {},
): readonly string[] {
  return comboboxRecipe(options)[part].split(" ");
}

/** The parts whose classes `options` change. */
function changedBy(options: ComboboxRecipeProps): readonly string[] {
  const plain: Readonly<Record<string, string>> = comboboxRecipe();
  return Object.entries(comboboxRecipe(options))
    .filter(([part, own]: readonly [string, string]) => own !== plain[part])
    .map(([part]: readonly [string, string]) => part);
}

/** Whether `name` gives its element a height, which would cut a mark above a capital. */
function givesHeight(name: string): boolean {
  return /(?:^|:)(?:h|min-h|max-h|size)-/u.test(name);
}

describe("the recipe of a combobox", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(comboboxRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "control",
      "inputArea",
      "chipGroup",
      "chip",
      "chipText",
      "chipDeleteTrigger",
      "chipDeleteIcon",
      "input",
      "actions",
      "clearTrigger",
      "clearIcon",
      "trigger",
      "indicator",
      "positioner",
      "content",
      "itemGroup",
      "itemGroupLabel",
      "item",
      "itemIcon",
      "itemContent",
      "itemText",
      "itemMatch",
      "itemDescription",
      "itemIndicator",
      "empty",
      "errorText",
    ]);
  });

  it("draws its words as a text field draws its own, and its list as a select draws its own", () => {
    const combobox = comboboxRecipe();
    const field = textFieldRecipe();
    const select = selectRecipe();

    expect({
      content: combobox.content,
      errorText: combobox.errorText,
      helperText: combobox.helperText,
      item: combobox.item,
      itemGroupLabel: combobox.itemGroupLabel,
      itemIndicator: combobox.itemIndicator,
      label: combobox.label,
      positioner: combobox.positioner,
      text: combobox.text,
    }).toStrictEqual({
      content: select.content,
      errorText: field.errorText,
      helperText: field.helperText,
      item: select.item,
      itemGroupLabel: select.itemGroupLabel,
      itemIndicator: select.itemIndicator,
      label: field.label,
      positioner: select.positioner,
      text: field.text,
    });
  });

  it("is a column that takes the width it is given, half as opaque while its root says that it is disabled", () => {
    expect(classesOf("root")).toStrictEqual([
      "flex",
      "flex-col",
      "gap-1.5",
      "text-sm",
      "min-w-0",
      "aria-disabled:opacity-50",
    ]);
  });

  it("draws the box as that of a text field: on card with an edge in input, a corner of 10 px, and text of 16 px on a coarse pointer", () => {
    expect(classesOf("control")).toStrictEqual(
      expect.arrayContaining([
        "rounded-lg",
        "border",
        "border-input",
        "bg-card",
        "text-sm/6",
        "font-normal",
        "text-foreground",
        "[transition:border-color_150ms]",
        "pointer-coarse:text-base/7",
      ]),
    );
  });

  it("shows the focus ring of the input on the box's edge, 2 px wide, and the edge in destructive while the input is invalid", () => {
    expect(
      classesOf("control").filter((name: string) => name.startsWith("has-")),
    ).toStrictEqual([
      "has-[input:focus-visible]:outline-2",
      "has-[input:focus-visible]:-outline-offset-1",
      "has-[input:focus-visible]:outline-ring",
      "has-aria-invalid:border-destructive",
    ]);
    expect(classesOf("input")).toContain("outline-none");
  });

  it("gives the input no height, with one value and with several, so that Ễ is whole", () => {
    expect(
      [
        ...classesOf("input"),
        ...classesOf("input", { multiple: true }),
        ...classesOf("control"),
        ...classesOf("inputArea", { multiple: true }),
      ].filter((name: string) => givesHeight(name)),
    ).toStrictEqual([]);
  });

  it("with several values changes the input and what holds it, alone", () => {
    expect(changedBy({ multiple: true })).toStrictEqual(["inputArea", "input"]);
  });

  it("hides its label and closes the gap it left, and changes nothing else", () => {
    expect(changedBy({ labelHidden: true })).toStrictEqual(["text", "label"]);
    expect(comboboxRecipe({ labelHidden: true }).label).toBe("sr-only");
  });

  it("takes a press on each button in the box over 44 px on a coarse pointer", () => {
    expect(classesOf("trigger")).toContain("pointer-coarse:size-11");
    expect(classesOf("clearTrigger")).toStrictEqual(classesOf("trigger"));
    // 34 px of button, with 5 px more above and under it.
    expect(classesOf("chipDeleteTrigger")).toStrictEqual(
      expect.arrayContaining([
        "pointer-coarse:h-8.5",
        "pointer-coarse:w-11",
        "pointer-coarse:after:absolute",
        "pointer-coarse:after:-inset-y-1.25",
      ]),
    );
  });

  it.each<ComboboxPart>(["trigger", "clearTrigger", "chipDeleteTrigger"])(
    "%s shows the focus ring inside its edge, and takes no press while it is disabled",
    (part: ComboboxPart) => {
      expect(classesOf(part)).toStrictEqual(
        expect.arrayContaining([
          "focus-visible:outline-2",
          "focus-visible:-outline-offset-2",
          "focus-visible:outline-ring",
          "disabled:pointer-events-none",
          "aria-disabled:pointer-events-none",
        ]),
      );
    },
  );

  it("marks what was typed in highlight, with the text that reads on it", () => {
    expect(classesOf("itemMatch")).toStrictEqual([
      "rounded-xs",
      "bg-highlight",
      "text-highlight-foreground",
    ]);
  });

  it("adds the classes of the app to the root alone", () => {
    expect(changedBy({ classNames: { root: "mt-4" } })).toStrictEqual(["root"]);
    expect(classesOf("root", { classNames: { root: "mt-4" } })).toContain(
      "mt-4",
    );
  });
});
