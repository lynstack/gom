import type { SidebarPart, SidebarRecipeProps } from "./sidebar.ts";
import { describe, expect, it } from "vitest";
import { CURRENT_PAGE } from "#src/parts/current-parts.ts";
import { sidebarRecipe } from "./sidebar.ts";

/** The classes of one part of a sidebar, one by one, with the options asked. */
function classesOf(
  part: SidebarPart,
  options?: SidebarRecipeProps,
): readonly string[] {
  return sidebarRecipe(options)[part].split(" ");
}

describe("the recipe of a sidebar", () => {
  it("is a wide column beside the page when nothing is chosen", () => {
    expect(sidebarRecipe()).toStrictEqual(
      sidebarRecipe({ collapsed: false, nested: false, sheet: false }),
    );
  });

  it("is 256 px wide, and 60 px collapsed, and changes over 200 ms", () => {
    expect(classesOf("root")).toContain("w-64");
    expect(classesOf("root", { collapsed: true })).toContain("w-15");
    expect(classesOf("root", { collapsed: true })).not.toContain("w-64");
    expect(classesOf("root")).toContain("[transition:width_200ms_ease-out]");
  });

  it("is hidden where the screen has no room for a column, but in a sheet, whose width it leaves alone", () => {
    expect(classesOf("root")).toContain("max-md:hidden");
    expect(classesOf("root", { sheet: true }).join(" ")).not.toMatch(
      /hidden|\bw-/u,
    );
    expect(classesOf("body", { sheet: true }).join(" ")).not.toContain(
      "overflow",
    );
  });

  it("moves nothing as it collapses: a part changes its opacity alone, the column its width, and the bar of what scrolls gives its room to the icons", () => {
    const wide = new Map(Object.entries(sidebarRecipe()));
    const changed = Object.entries(sidebarRecipe({ collapsed: true })).flatMap(
      ([part, classes]: readonly [string, string]) => {
        const before = new Set(wide.get(part)?.split(" "));
        return classes
          .split(" ")
          .filter((one: string) => !before.has(one))
          .map((one: string) => `${part} ${one}`);
      },
    );

    expect(changed.toSorted()).toStrictEqual([
      "body [&::-webkit-scrollbar]:hidden",
      "body [scrollbar-width:none]",
      "count opacity-0",
      "headerText opacity-0",
      "itemGroupLabel opacity-0",
      "itemIndicator opacity-0",
      "itemText opacity-0",
      "root w-15",
    ]);
    expect(classesOf("mark")).toContain("opacity-0");
    expect(classesOf("separator")).toContain("opacity-0");
  });

  it.each(["item", "triggerItem"] as const)(
    "makes %s 36 px tall, and 44 px for a finger, with its ring inside its edge",
    (part: "item" | "triggerItem") => {
      expect(classesOf(part)).toStrictEqual(
        expect.arrayContaining([
          "min-h-9",
          "pointer-coarse:min-h-11",
          "focus-visible:-outline-offset-2",
        ]),
      );
    },
  );

  it("starts a page under a row where the words of the row do", () => {
    expect(classesOf("item")).toContain("ps-1");
    expect(classesOf("item", { nested: true })).toContain("ps-3.5");
    expect(classesOf("item", { nested: true })).not.toContain("ps-1");
  });

  it("gives a row that hides the page that is open the look of that page", () => {
    const folded = classesOf("triggerItem")
      .filter((one: string) => one.includes("group-has-"))
      .map((one: string) => one.replace(/^.*:/u, ""));
    const current = CURRENT_PAGE.split(" ").map((one: string) =>
      one.replace(/^.*:/u, ""),
    );

    expect(folded.toSorted()).toStrictEqual(current.toSorted());
  });

  it("marks a submenu by a name, never as a plain group, which a control that an app puts near it would read", () => {
    expect(classesOf("submenu")).toStrictEqual(["group/submenu"]);
  });
});
