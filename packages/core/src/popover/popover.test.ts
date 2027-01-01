import { describe, expect, it } from "vitest";

import type { PopoverPart, PopoverSize } from "./popover.ts";
import { popoverRecipe } from "./popover.ts";

/** The classes of one part of a popover, one by one. */
function classesOf(part: PopoverPart): readonly string[] {
  return popoverRecipe()[part].split(" ");
}

describe("the recipe of a popover", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(popoverRecipe())).toStrictEqual([
      "positioner",
      "content",
      "arrow",
      "arrowTip",
      "heading",
      "title",
      "description",
      "body",
    ]);
  });

  it("places the box on the layer of what floats", () => {
    expect(classesOf("positioner")).toStrictEqual(["z-(--z-overlay)"]);
  });

  it("draws the box on popover with an edge in border and a shadow, with a corner of 12 px", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "bg-popover",
        "text-popover-foreground",
        "border",
        "border-border",
        "shadow-float",
        "rounded-xl",
      ]),
    );
  });

  it("keeps the box within the room the screen leaves it", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "max-w-(--available-width)",
        "max-h-(--available-height)",
      ]),
    );
  });

  it.each([
    ["sm", "w-56"],
    ["md", "w-72"],
    ["lg", "w-96"],
    ["fit", "w-max"],
  ] as const)(
    "%s makes the box %s, and sets no other width",
    (size: PopoverSize, width: string) => {
      const widths = popoverRecipe({ size })
        .content.split(" ")
        .filter((name: string) => name.startsWith("w-"));

      expect(widths).toStrictEqual([width]);
    },
  );

  it("as wide as its content, stops at the width of lg, and at the room the screen leaves it", () => {
    expect(popoverRecipe({ size: "fit" }).content.split(" ")).toContain(
      "max-w-[min(24rem,var(--available-width))]",
    );
  });

  it("is md when no size is given", () => {
    expect(popoverRecipe()).toStrictEqual(popoverRecipe({ size: "md" }));
  });

  it("with no padding leaves the body no room of its own, around it or between two things in it, and keeps the heading 12 px over it", () => {
    const md = popoverRecipe({ padding: "md" });
    const none = popoverRecipe({ padding: "none" });

    expect(popoverRecipe()).toStrictEqual(md);
    expect(md.body.split(" ")).toContain("p-4");
    expect(none.body.split(" ")).toStrictEqual(
      md.body
        .split(" ")
        .filter((name: string) => !["gap-3", "p-4"].includes(name)),
    );
    expect(none.heading.split(" ")).toStrictEqual([
      ...md.heading.split(" ").filter((name: string) => name !== "-mb-1"),
      "pb-3",
    ]);
    expect({ ...none, body: md.body, heading: md.heading }).toStrictEqual(md);
  });

  it("gives a size's classes to the box alone", () => {
    const md = popoverRecipe({ size: "md" });
    const lg = popoverRecipe({ size: "lg" });

    expect({ ...lg, content: md.content }).toStrictEqual(md);
  });

  it("lets the box appear and leave by its state, from where it is placed", () => {
    expect(
      classesOf("content").filter((name: string) =>
        /animate-|origin-/u.test(name),
      ),
    ).toStrictEqual([
      "origin-(--transform-origin)",
      "data-[state=closed]:animate-popover-out",
      "data-[state=open]:animate-popover-in",
    ]);
  });

  it("places the arrow from the box, which so does not scroll: its body does", () => {
    expect(classesOf("content")).toContain("relative");
    expect(
      classesOf("content").filter((name: string) =>
        name.startsWith("overflow"),
      ),
    ).toStrictEqual([]);
    expect(classesOf("body")).toStrictEqual(
      expect.arrayContaining([
        "min-h-0",
        "overflow-y-auto",
        "overscroll-contain",
      ]),
    );
  });

  it("makes the arrow a square of 8 px in the fill of the box, and draws the half past the box's edge with the box's edge", () => {
    expect(classesOf("arrow")).toStrictEqual([
      "[--arrow-background:var(--color-popover)]",
      "[--arrow-size:--spacing(2)]",
    ]);
    expect(classesOf("arrowTip")).toStrictEqual([
      "border",
      "[clip-path:polygon(0_0,100%_0,0_100%)]",
      "border-border",
    ]);
  });

  it("sets the title at 14 px and weight 600, with the description 4 px under it in muted-foreground, 16 px from the box's edge", () => {
    expect(classesOf("content")).toContain("text-sm");
    expect(classesOf("title")).toStrictEqual(["font-semibold"]);
    expect(classesOf("description")).toStrictEqual(["text-muted-foreground"]);
    expect(classesOf("heading")).toStrictEqual([
      "flex",
      "shrink-0",
      "flex-col",
      "gap-1",
      "px-4",
      "pt-4",
      "-mb-1",
    ]);
  });

  it("gives the body 16 px of room, and puts each thing it holds 12 px under the one before", () => {
    expect(classesOf("body")).toStrictEqual(
      expect.arrayContaining(["flex", "flex-col", "gap-3", "p-4"]),
    );
  });

  it("shows the focus ring inside the edge of a body that takes the focus to be scrolled", () => {
    expect(
      classesOf("body").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-2",
      "focus-visible:outline-ring",
    ]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = popoverRecipe();
    const placed = popoverRecipe({ classNames: { content: "min-h-40" } });

    expect(placed.content).toBe(`${plain.content} min-h-40`);
    expect({ ...placed, content: plain.content }).toStrictEqual(plain);
  });
});
