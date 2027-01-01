import type { DataTablePart, DataTableRecipeProps } from "./data-table.ts";
import { describe, expect, it } from "vitest";
import { dataTableRecipe } from "./data-table.ts";

/** The classes of the part `part` of `dataTableRecipe(props)`, one by one. */
function classesOf(
  part: DataTablePart,
  props?: DataTableRecipeProps,
): readonly string[] {
  return dataTableRecipe(props)[part].split(" ");
}

describe("the recipe of a data table", () => {
  it("draws pages of 45 px rows, which become a list where it is narrow, when nothing is chosen", () => {
    expect(dataTableRecipe()).toStrictEqual(
      dataTableRecipe({ narrow: "list", size: "md", virtual: false }),
    );
  });

  it.each([
    ["md", "@min-[40rem]/table:h-11.25", "h-11.25"],
    ["sm", "@min-[40rem]/table:h-9.25", "h-9.25"],
  ] as const)(
    "in %s makes a cell %s beside a list, and %s where it scrolls",
    (size, list, scroll) => {
      expect(classesOf("cell", { narrow: "list", size })).toContain(list);
      expect(classesOf("cell", { narrow: "scroll", size })).toContain(scroll);
    },
  );

  it("takes the header away from a narrow list alone", () => {
    const gone = "@max-[40rem]/table:hidden";

    expect(classesOf("header", { narrow: "list" })).toContain(gone);
    expect(classesOf("header", { narrow: "scroll" })).not.toContain(gone);
  });

  it("scrolls a virtual table in a box 560 px tall, where the browser keeps no place of its own, and a page of rows sideways alone", () => {
    expect(classesOf("frame", { virtual: true })).toContain("flex-[1_1_35rem]");
    expect(classesOf("viewport", { virtual: true })).toStrictEqual(
      expect.arrayContaining(["overflow-auto", "[overflow-anchor:none]"]),
    );
    expect(classesOf("viewport")).toContain("overflow-x-auto");
  });

  it.each(["viewport", "sortTrigger", "columnTrigger"] as const)(
    "draws the focus ring of %s",
    (part) => {
      expect(classesOf(part)).toStrictEqual(
        expect.arrayContaining([
          "focus-visible:outline-2",
          "focus-visible:outline-ring",
        ]),
      );
    },
  );

  it("adds the app's classes to the root, after its own", () => {
    const own = dataTableRecipe().root;

    expect(dataTableRecipe({ classNames: { root: "mt-4" } }).root).toBe(
      `${own} mt-4`,
    );
  });
});
