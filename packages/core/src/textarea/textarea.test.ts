import { describe, expect, it } from "vitest";

import type { TextareaPart } from "./textarea.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";
import { textareaRecipe } from "./textarea.ts";

/** The classes of one part of a text area, one by one. */
function classesOf(part: TextareaPart): readonly string[] {
  return textareaRecipe()[part].split(" ");
}

/** What only an input of one line wears: the end of a value too long for it, the box of its placeholder, and the button that empties a search. */
const OF_ONE_LINE = new Set([
  "text-ellipsis",
  "placeholder:overflow-x-clip",
  "placeholder:overflow-y-visible",
  "[&::-webkit-search-cancel-button]:cursor-pointer",
  "[&::-webkit-search-cancel-button]:opacity-70",
  "[&::-webkit-search-cancel-button]:grayscale",
]);

/** What only a text area wears: its least height, and the corner a person drags. */
const OF_SEVERAL_LINES = new Set([
  "min-h-16",
  "resize-y",
  "pointer-coarse:min-h-18",
]);

describe("the recipe of a text area", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(textareaRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "textarea",
      "errorText",
    ]);
  });

  it.each(["root", "text", "label", "helperText", "errorText"] as const)(
    "draws its %s as a text field draws its own",
    (part: "helperText" | "errorText" | "label" | "root" | "text") => {
      expect(textareaRecipe()[part]).toBe(textFieldRecipe()[part]);
    },
  );

  it("draws its box as a text field draws its input, but for what one line alone needs", () => {
    const input = textFieldRecipe().input.split(" ");

    expect(
      classesOf("textarea").filter(
        (name: string) => !OF_SEVERAL_LINES.has(name),
      ),
    ).toStrictEqual(input.filter((name: string) => !OF_ONE_LINE.has(name)));
    expect(input).toStrictEqual(expect.arrayContaining([...OF_ONE_LINE]));
  });

  it("is never under two rows tall, which are 64 px, and 72 px on a coarse pointer", () => {
    expect(classesOf("textarea")).toStrictEqual(
      expect.arrayContaining(["min-h-16", "pointer-coarse:min-h-18"]),
    );
  });

  it("takes its height from its rows: the recipe sets none, and no most", () => {
    expect(
      classesOf("textarea").filter((name: string) =>
        /(?:^|:)(?:h|max-h|size|field-sizing)-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("is dragged taller by its corner, and never wider", () => {
    expect(classesOf("textarea")).toContain("resize-y");
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = textareaRecipe();
    const hidden = textareaRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it("shows its label when nothing is said", () => {
    expect(textareaRecipe()).toStrictEqual(
      textareaRecipe({ labelHidden: false }),
    );
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = textareaRecipe();
    const placed = textareaRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
