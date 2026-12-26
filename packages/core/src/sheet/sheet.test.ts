import { describe, expect, it } from "vitest";

import type { SheetPart } from "./sheet.ts";
import { dialogRecipe } from "#src/dialog/dialog.ts";
import { sheetRecipe } from "./sheet.ts";

/** The classes of one part of a sheet, one by one. */
function classesOf(part: SheetPart): readonly string[] {
  return sheetRecipe()[part].split(" ");
}

describe("the recipe of a sheet", () => {
  it("gives classes to each part of a dialog, and to the top edge that is pulled with its handle", () => {
    expect(Object.keys(sheetRecipe())).toStrictEqual([
      "backdrop",
      "positioner",
      "content",
      "grabber",
      "grabberIndicator",
      "header",
      "heading",
      "title",
      "description",
      "closeTrigger",
      "icon",
      "body",
      "footer",
    ]);
  });

  it("draws the title, the description, the button that closes and its cross as a dialog does", () => {
    const sheet = sheetRecipe();
    const dialog = dialogRecipe();

    expect([
      sheet.heading,
      sheet.title,
      sheet.description,
      sheet.closeTrigger,
      sheet.icon,
    ]).toStrictEqual([
      dialog.heading,
      dialog.title,
      dialog.description,
      dialog.closeTrigger,
      dialog.icon,
    ]);
  });

  it("places the sheet at the bottom of the screen, in the middle", () => {
    expect(classesOf("positioner")).toStrictEqual([
      "fixed",
      "inset-0",
      "z-(--z-overlay)",
      "flex",
      "items-end",
      "justify-center",
    ]);
  });

  it("makes the sheet 640 px wide and 85% of the screen tall at most, with corners of 24 px at the top and no bottom edge", () => {
    const classes = classesOf("content");

    expect(classes).toStrictEqual(
      expect.arrayContaining([
        "w-full",
        "max-w-160",
        "max-h-[85dvh]",
        "rounded-t-4xl",
        "border-x",
        "border-t",
        "bg-popover",
      ]),
    );
    expect(
      classes.filter((name: string) => /^border(?:-[bxyt])?$/u.test(name)),
    ).toStrictEqual(["border-x", "border-t"]);
  });

  it("slides the sheet in and out by its state, and back up by a transition of its transform alone", () => {
    expect(classesOf("content")).toStrictEqual(
      expect.arrayContaining([
        "data-[state=open]:animate-sheet-in",
        "data-[state=closed]:animate-sheet-out",
        "[transition:transform_280ms_cubic-bezier(0.32,0.72,0,1)]",
      ]),
    );
  });

  it("fades the scrim by how far the sheet is pulled, and by its state", () => {
    expect(classesOf("backdrop")).toStrictEqual(
      expect.arrayContaining([
        "bg-scrim",
        "opacity-[calc(1-var(--drawer-swipe-progress,0))]",
        "data-[state=open]:animate-sheet-scrim-in",
        "data-[state=closed]:animate-sheet-scrim-out",
      ]),
    );
  });

  it("draws the handle 36 px by 4 px, a pill in the color of a control's edge, 8 px under the top edge", () => {
    expect(classesOf("grabberIndicator")).toStrictEqual([
      "h-1",
      "w-9",
      "rounded-full",
      "bg-input",
    ]);
    expect(classesOf("grabber")).toStrictEqual([
      "flex",
      "shrink-0",
      "justify-center",
      "pt-2",
    ]);
    expect(classesOf("header")).toContain("pt-1");
  });

  it("leaves under its last part the room a phone keeps at its bottom edge, and 20 px at least", () => {
    expect(classesOf("footer")).toContain(
      "pb-[max(1.25rem,env(safe-area-inset-bottom))]",
    );
    expect(classesOf("body")).toContain(
      "last:pb-[max(1.25rem,env(safe-area-inset-bottom))]",
    );
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = sheetRecipe();
    const placed = sheetRecipe({ classNames: { content: "min-h-80" } });

    expect(placed.content).toBe(`${plain.content} min-h-80`);
    expect({ ...placed, content: plain.content }).toStrictEqual(plain);
  });
});
