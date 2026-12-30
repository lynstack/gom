import type { PaginationPart, PaginationSize } from "./pagination.ts";
import { describe, expect, it } from "vitest";
import { paginationRecipe } from "./pagination.ts";

/** The classes of the part `part` of `paginationRecipe(props)`, one by one. */
function classesOf(
  part: PaginationPart,
  props?: Parameters<typeof paginationRecipe>[0],
): readonly string[] {
  return paginationRecipe(props)[part].split(" ");
}

/** Each control of the row. */
const CONTROLS = ["prevTrigger", "item", "nextTrigger"] as const;

describe("the recipe of a pagination", () => {
  it("is 40 px tall, for more pages than fit a phone, when nothing is chosen", () => {
    expect(paginationRecipe()).toStrictEqual(
      paginationRecipe({ few: false, size: "md" }),
    );
  });

  it.each<[PaginationSize, readonly string[], readonly [string, string]]>([
    ["md", ["h-10", "min-w-10", "rounded-lg"], ["size-10", "*:size-5"]],
    ["sm", ["h-8", "min-w-8", "rounded-md"], ["size-8", "*:size-4"]],
  ])(
    "in %s makes each control %j, and a gap and an arrow %j",
    (size, measures, [gap, arrow]) => {
      for (const part of CONTROLS) {
        expect(classesOf(part, { size })).toStrictEqual(
          expect.arrayContaining([...measures]),
        );
      }

      expect(classesOf("ellipsis", { size })).toContain(gap);
      expect(classesOf("prevTrigger", { size })).toContain(arrow);
      expect(classesOf("nextTrigger", { size })).toContain(arrow);
    },
  );

  it.each(CONTROLS)(
    "makes %s 44 px each way on a coarse pointer, and draws its focus ring",
    (part) => {
      expect(classesOf(part)).toStrictEqual(
        expect.arrayContaining([
          "pointer-coarse:h-11",
          "pointer-coarse:min-w-11",
          "focus-visible:outline-2",
          "focus-visible:outline-ring",
        ]),
      );
    },
  );

  it("gives the current page the tint of a selected item, which does not change on hover, and the system's own color in forced colors", () => {
    const classes = classesOf("item");

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "aria-[current=page]:bg-primary/10",
        "aria-[current=page]:text-primary",
        "forced-colors:aria-[current=page]:bg-[Highlight]",
        "forced-colors:aria-[current=page]:text-[HighlightText]",
      ]),
    );
    expect(
      classes.filter((name: string) => name.startsWith("hover:")),
    ).toStrictEqual([]);
  });

  it("shows the pages from 480 px of its own width, and their number under it, never both", () => {
    expect(classesOf("root")).toContain("@container");
    expect(classesOf("list")).toContain("@max-[30rem]:hidden");
    expect(classesOf("status")).toContain("@min-[30rem]:hidden");
  });

  it("shows pages that are few at any width", () => {
    expect(classesOf("list", { few: true })).not.toContain(
      "@max-[30rem]:hidden",
    );
  });

  it("leaves where the row stands to the app, whose classes come after its own", () => {
    expect(
      classesOf("root").filter((name: string) => name.startsWith("justify-")),
    ).toStrictEqual([]);
    expect(paginationRecipe({ classNames: { root: "justify-end" } }).root).toBe(
      `${paginationRecipe().root} justify-end`,
    );
  });
});
