import { describe, expect, it } from "vitest";

import type { TooltipPart } from "./tooltip.ts";
import { tooltipRecipe } from "./tooltip.ts";

/** The classes of one part of a tooltip, one by one. */
function classesOf(part: TooltipPart): readonly string[] {
  return tooltipRecipe()[part].split(" ");
}

describe("the recipe of a tooltip", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(tooltipRecipe())).toStrictEqual([
      "positioner",
      "content",
      "arrow",
      "arrowTip",
    ]);
  });

  it("places the box on the layer of what floats", () => {
    expect(classesOf("positioner")).toStrictEqual(["z-(--z-overlay)"]);
  });

  it("draws the box in foreground with background as its text, with a corner of 8 px and no shadow", () => {
    expect(
      classesOf("content").filter((name: string) =>
        /^(?:bg-|text-background|rounded-|shadow)/u.test(name),
      ),
    ).toStrictEqual(["rounded-sm", "bg-foreground", "text-background"]);
  });

  it("gives the box an edge that is transparent, which forced colors draws", () => {
    expect(
      classesOf("content").filter((name: string) => name.startsWith("border")),
    ).toStrictEqual(["border", "border-transparent"]);
  });

  it("keeps the box to 240 px, with 4 px above and under its words and 8 px beside them, and wraps a word too long for it", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining(["max-w-60", "px-2", "py-1", "wrap-break-word"]),
    );
  });

  it("sets its text at 12 px on an 18 px line and weight 500, from the start", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining(["text-xs/4.5", "font-medium", "text-start"]),
    );
  });

  it("lets the box appear and leave by its state, from where its arrow is, and at once after another tooltip", () => {
    expect(
      classesOf("content").filter((name: string) =>
        /animate-|origin-/u.test(name),
      ),
    ).toStrictEqual([
      "origin-(--transform-origin)",
      "not-data-instant:data-[state=closed]:animate-tooltip-out",
      "not-data-instant:data-[state=open]:animate-tooltip-in",
    ]);
  });

  it("places the arrow from the box, so that it stands the same while the box appears and once it has", () => {
    expect(classesOf("content")).toContain("relative");
  });

  it("makes the arrow a square of 8 px in the fill of the box", () => {
    expect(classesOf("arrow")).toStrictEqual([
      "[--arrow-background:var(--color-foreground)]",
      "[--arrow-size:--spacing(2)]",
    ]);
  });

  it("draws the half of the arrow that is past the box's edge, with an edge that forced colors draws", () => {
    expect(classesOf("arrowTip")).toStrictEqual([
      "border",
      "[clip-path:polygon(0_0,100%_0,0_100%)]",
      "border-transparent",
    ]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = tooltipRecipe();
    const placed = tooltipRecipe({ classNames: { content: "max-w-40" } });

    expect(placed.content).toBe(`${plain.content} max-w-40`);
    expect({ ...placed, content: plain.content }).toStrictEqual(plain);
  });
});
