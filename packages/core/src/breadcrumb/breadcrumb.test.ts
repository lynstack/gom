import type { BreadcrumbPart, BreadcrumbPlace } from "./breadcrumb.ts";
import { describe, expect, it } from "vitest";
import { breadcrumbRecipe } from "./breadcrumb.ts";

/** The classes of one part of a breadcrumb, one by one. */
function classesOf(
  part: BreadcrumbPart,
  props?: Parameters<typeof breadcrumbRecipe>[0],
): readonly string[] {
  return breadcrumbRecipe(props)[part].split(" ");
}

describe("the recipe of a breadcrumb", () => {
  it("measures its own width, and not that of the screen", () => {
    expect(classesOf("root")).toContain("@container");
  });

  it("shows either the pages above or what takes their place, never both", () => {
    expect(classesOf("item", { place: "wide" })).toContain(
      "@max-[30rem]:hidden",
    );
    expect(classesOf("item", { place: "narrow" })).toContain(
      "@min-[30rem]:hidden",
    );
  });

  it.each<BreadcrumbPlace>(["parent", "current"])(
    "shows the %s page at any width",
    (place: BreadcrumbPlace) => {
      expect(breadcrumbRecipe({ place }).item).not.toContain("hidden");
    },
  );

  it("cuts the current page before the one above it, which takes half the row at most", () => {
    expect(classesOf("item", { place: "parent" })).toStrictEqual(
      expect.arrayContaining(["max-w-[50cqi]", "shrink-[0.0001]"]),
    );
    expect(breadcrumbRecipe({ place: "current" }).item).not.toContain("shrink");
  });

  it("puts the text of its first item in line with what is around the row", () => {
    expect(classesOf("item", { lead: true })).toContain("-ms-2");
    expect(classesOf("item")).not.toContain("-ms-2");
  });

  it("draws the focus ring of a link inside it, where the row cannot cut it, and makes it 44 px tall on a coarse pointer", () => {
    expect(classesOf("link")).toStrictEqual(
      expect.arrayContaining([
        "focus-visible:-outline-offset-2",
        "focus-visible:outline-ring",
        "pointer-coarse:py-3",
      ]),
    );
  });
});
