import type { TablePart, TableRecipeProps } from "./table.ts";
import { describe, expect, it } from "vitest";
import { tableRecipe } from "./table.ts";

/** The classes of the part `part` of `tableRecipe(props)`, one by one. */
function classesOf(
  part: TablePart,
  props?: TableRecipeProps,
): readonly string[] {
  return tableRecipe(props)[part].split(" ");
}

describe("the recipe of a table", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(tableRecipe())).toStrictEqual([
      "root",
      "table",
      "caption",
      "label",
      "header",
      "body",
      "footer",
      "head",
      "cell",
    ]);
  });

  it("is plain, with its name shown, no row named and no numbers, when nothing is chosen", () => {
    expect(tableRecipe()).toStrictEqual(
      tableRecipe({
        labelHidden: false,
        numeric: false,
        ofRow: false,
        variant: "plain",
      }),
    );
  });

  it("scrolls sideways in itself, keeps in it what sticks, and draws a focus ring", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "group/table",
        "overflow-x-auto",
        "relative",
        "isolate",
        "focus-visible:outline-2",
        "focus-visible:outline-ring",
      ]),
    );
  });

  it("draws a card of 16 px corners around the rows, and nothing around a plain table", () => {
    const card = [
      "rounded-2xl",
      "border",
      "border-border",
      "bg-card",
      "text-card-foreground",
    ];

    expect(classesOf("root", { variant: "card" })).toStrictEqual(
      expect.arrayContaining(card),
    );
    expect(
      classesOf("root").filter((name: string) => card.includes(name)),
    ).toStrictEqual([]);
  });

  it.each(["head", "cell"] as const)(
    "gives a %s of numbers digits of one width, at the end, on one line",
    (part) => {
      const numbers = ["text-end", "whitespace-nowrap", "tabular-nums"];

      expect(classesOf(part, { numeric: true })).toStrictEqual(
        expect.arrayContaining(numbers),
      );
      expect(
        classesOf(part).filter((name: string) => numbers.includes(name)),
      ).toStrictEqual([]);
    },
  );

  it("draws the line above a cell and above the head of a row, and none above the head of a column", () => {
    expect(classesOf("cell")).toContain("border-t");
    expect(classesOf("head", { ofRow: true })).toContain("border-t");
    expect(classesOf("head")).not.toContain("border-t");
  });

  it("keeps in sight the head of a column alone, in a card alone", () => {
    const sticky = "group-data-[variant=card]/table:sticky";

    expect(classesOf("head")).toContain(sticky);
    expect(classesOf("head")).not.toContain("sticky");
    expect(classesOf("head", { ofRow: true })).not.toContain(sticky);
  });

  it("gives a hidden name no room, and leaves it to a screen reader", () => {
    expect(classesOf("caption", { labelHidden: true })).toContain("sr-only");
    expect(classesOf("caption", { labelHidden: true })).not.toContain("pb-3");
    expect(classesOf("caption")).toContain("pb-3");
    expect(classesOf("caption", { variant: "card" })).toContain("border-b");
  });

  it("puts the app's classes after its own", () => {
    expect(tableRecipe({ classNames: { root: "max-h-96" } }).root).toBe(
      `${tableRecipe().root} max-h-96`,
    );
  });
});
