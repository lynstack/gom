import { describe, expect, it } from "vitest";

import type { MenuItemVariant, MenuPart } from "./menu.ts";
import { menuRecipe } from "./menu.ts";

/** The classes of one part of a menu, one by one, for an item of `variant`. */
function classesOf(
  part: MenuPart,
  variant?: MenuItemVariant,
): readonly string[] {
  return menuRecipe({ variant })[part].split(" ");
}

describe("the recipe of a menu", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(menuRecipe())).toStrictEqual([
      "positioner",
      "content",
      "itemGroupLabel",
      "item",
      "itemIndicator",
      "indicator",
      "shortcut",
      "separator",
    ]);
  });

  it("draws a neutral item when nothing is chosen", () => {
    expect(menuRecipe()).toStrictEqual(menuRecipe({ variant: "neutral" }));
  });

  it("places the list on the layer of what floats", () => {
    expect(classesOf("positioner")).toStrictEqual(["z-(--z-overlay)"]);
  });

  it("draws the list on popover with an edge in border and a shadow, with a corner of 14 px and 4 px of room inside it", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "bg-popover",
        "text-popover-foreground",
        "border",
        "border-border",
        "shadow-float",
        "rounded-xl",
        "p-1",
      ]),
    );
  });

  it("keeps the list from 176 to 320 px wide, and within the room the screen leaves it, where it scrolls", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "min-w-44",
        "max-w-[min(20rem,var(--available-width))]",
        "max-h-(--available-height)",
        "overflow-y-auto",
        "overscroll-contain",
      ]),
    );
  });

  it("lets the list appear and leave by its state, from where it is placed", () => {
    expect(
      classesOf("content").filter((name: string) =>
        /animate-|origin-/u.test(name),
      ),
    ).toStrictEqual([
      "origin-(--transform-origin)",
      "data-[state=closed]:animate-menu-out",
      "data-[state=open]:animate-menu-in",
    ]);
  });

  it("sets an item's text at 14 px and weight 500, and a heading's at 12 px on an 18 px line in muted-foreground", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining(["text-sm", "font-medium"]),
    );
    expect(classesOf("itemGroupLabel")).toStrictEqual([
      "px-2",
      "pt-1.5",
      "pb-1",
      "text-xs/4.5",
      "text-muted-foreground",
    ]);
  });

  it("makes an item 32 px tall at least, and 44 px on a coarse pointer, with a corner of 10 px and 8 px before an icon's word", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining([
        "min-h-8",
        "pointer-coarse:min-h-11",
        "rounded-md",
        "px-2",
        "py-1.5",
        "gap-2",
      ]),
    );
  });

  it.each<[MenuItemVariant, readonly string[]]>([
    [
      "neutral",
      [
        "data-highlighted:bg-accent",
        "data-highlighted:text-accent-foreground",
        "data-[state=open]:bg-accent",
        "data-[state=open]:text-accent-foreground",
      ],
    ],
    [
      "destructive",
      [
        "text-destructive",
        "data-highlighted:bg-destructive/10",
        "data-[state=open]:bg-destructive/10",
      ],
    ],
  ])(
    "fills a %s item that has the focus, or that holds its menu of more open, with %j",
    (variant: MenuItemVariant, drawn: readonly string[]) => {
      expect(
        classesOf("item", variant).filter((name: string) =>
          /bg-|text-/u.test(name),
        ),
      ).toStrictEqual([...drawn]);
    },
  );

  it("shows the focus ring inside the edge of the item that has the focus, and a transparent one, which forced colors draws, under the pointer and while its menu of more is open", () => {
    expect(
      classesOf("item").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "data-highlighted:outline-2",
      "data-highlighted:-outline-offset-2",
      "data-highlighted:not-hover:not-data-[state=open]:not-[[data-by-pointer]_*]:outline-ring",
      "in-data-by-pointer:data-highlighted:outline-transparent",
      "data-highlighted:hover:outline-transparent",
      "data-highlighted:data-[state=open]:outline-transparent",
    ]);
  });

  it("shows a disabled item half as opaque, with no hand over it", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining([
        "cursor-pointer",
        "data-disabled:cursor-default",
        "data-disabled:opacity-50",
      ]),
    );
  });

  it("puts the check and the arrow, each 16 px, at the end of their item by the direction of the text", () => {
    expect(classesOf("itemIndicator")).toStrictEqual([
      "ms-auto",
      "size-4",
      "shrink-0",
    ]);
    expect(classesOf("indicator")).toStrictEqual([
      "ms-auto",
      "size-4",
      "shrink-0",
    ]);
  });

  it("gives the keys at the end of an item the room that its label leaves, 16 px from it with the gap, and hides them on a coarse pointer", () => {
    expect(classesOf("shortcut")).toStrictEqual([
      "flex",
      "shrink-0",
      "grow",
      "justify-end",
      "ps-2",
      "pointer-coarse:hidden",
    ]);
  });

  it("draws the separator in border, from edge to edge of the list, 4 px from the items", () => {
    expect(classesOf("separator")).toStrictEqual([
      "-mx-1",
      "my-1",
      "border-t",
      "border-border",
    ]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = menuRecipe();
    const placed = menuRecipe({ classNames: { content: "min-w-56" } });

    expect(placed.content).toBe(`${plain.content} min-w-56`);
    expect({ ...placed, content: plain.content }).toStrictEqual(plain);
  });
});
