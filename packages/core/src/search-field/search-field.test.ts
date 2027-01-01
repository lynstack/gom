import { describe, expect, it } from "vitest";

import type { SearchFieldPart, SearchFieldSize } from "./search-field.ts";
import { searchFieldRecipe } from "./search-field.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a search field, one by one. */
function classesOf(
  part: SearchFieldPart,
  size?: SearchFieldSize,
): readonly string[] {
  return searchFieldRecipe({ size })[part].split(" ");
}

/** What a text field draws that a search field does not: its edge, its ground, its sides, and how it shows as invalid. */
const OF_A_TEXT_FIELD = new Set([
  "border-input",
  "bg-card",
  "[transition:border-color_150ms]",
  "aria-invalid:border-destructive",
  "px-3",
]);

describe("the recipe of a search field", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(searchFieldRecipe())).toStrictEqual([
      "root",
      "icon",
      "input",
      "spinner",
    ]);
  });

  it.each<SearchFieldSize>(["compact", "md"])(
    "at %s, is as tall as a text field, with its corner, its text and its ring",
    (size: SearchFieldSize) => {
      const shared = textFieldRecipe({ size })
        .input.split(" ")
        .filter((name: string) => !OF_A_TEXT_FIELD.has(name));

      expect(classesOf("input", size)).toStrictEqual(
        expect.arrayContaining(shared),
      );
    },
  );

  it("is a fill in muted with an edge that only forced colors draws, and leaves room for its icon", () => {
    expect(classesOf("input")).toStrictEqual(
      expect.arrayContaining([
        "border",
        "border-transparent",
        "bg-muted",
        "ps-9",
        "pe-3",
      ]),
    );
  });

  it("lets a press through its icon and its spinner, to the input", () => {
    expect(classesOf("icon")).toContain("pointer-events-none");
    expect(classesOf("spinner")).toContain("pointer-events-none");
  });

  it("shows its spinner once the wait is felt, on the fill of the field", () => {
    expect(classesOf("spinner")).toStrictEqual(
      expect.arrayContaining(["animate-late", "bg-muted", "end-8"]),
    );
  });

  it("dims as a whole when its input is disabled", () => {
    expect(classesOf("root")).toContain("has-disabled:opacity-50");
  });

  it("is 40 px tall when nothing is said", () => {
    expect(searchFieldRecipe()).toStrictEqual(
      searchFieldRecipe({ size: "md" }),
    );
  });
});
