import { describe, expect, it } from "vitest";
import type { CommandPalettePart } from "./command-palette.ts";
import { comboboxRecipe } from "#src/combobox/combobox.ts";
import { commandPaletteRecipe } from "./command-palette.ts";
import { dialogRecipe } from "#src/dialog/dialog.ts";

/** The classes of one part of a command palette, one by one. */
function classesOf(part: CommandPalettePart): readonly string[] {
  return commandPaletteRecipe()[part].split(" ");
}

describe("the recipe of a command palette", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(commandPaletteRecipe())).toStrictEqual([
      "backdrop",
      "positioner",
      "content",
      "root",
      "control",
      "icon",
      "input",
      "closeTrigger",
      "body",
      "itemGroup",
      "itemGroupLabel",
      "item",
      "itemIcon",
      "itemContent",
      "itemText",
      "itemMatch",
      "itemDescription",
      "itemShortcut",
      "empty",
      "footer",
    ]);
  });

  it("dims the page as a dialog does, and is a window as a dialog's is, 640 px wide at most", () => {
    const dialog = dialogRecipe({ size: "lg" });

    expect(commandPaletteRecipe().backdrop).toBe(dialog.backdrop);
    expect(classesOf("content")).toStrictEqual([
      ...dialog.content.split(" "),
      "overflow-hidden",
    ]);
  });

  it("stands at the top of the viewport, and not in its middle, so that the input stays in place", () => {
    expect(classesOf("positioner")).toContain("items-start");
    expect(classesOf("positioner")).not.toContain("items-center");
  });

  it("marks what was typed as a combobox does", () => {
    expect(commandPaletteRecipe().itemMatch).toBe(comboboxRecipe().itemMatch);
  });

  it("types at 16 px, under which Safari on a phone zooms in, on a line of 28 px that holds the upper mark of Ễ", () => {
    expect(classesOf("input")).toContain("text-base/7");
    expect(
      classesOf("input").filter((name: string) =>
        /(?:^|:)(?:h|min-h|max-h|size)-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it.each<CommandPalettePart>(["item", "closeTrigger"])(
    "%s is 44 px tall at least on a coarse pointer",
    (part: CommandPalettePart) => {
      expect(classesOf(part)).toContain("pointer-coarse:min-h-11");
    },
  );

  it("ends the list above the keyboard of a phone, and hides there the keys that a phone has not", () => {
    expect(classesOf("body")).toStrictEqual(
      expect.arrayContaining([
        "max-h-96",
        "pointer-coarse:max-h-[min(24rem,38dvh)]",
      ]),
    );
    expect(classesOf("itemShortcut")).toContain("pointer-coarse:hidden");
  });

  it("adds the classes of the app to the part they are given for", () => {
    const own = commandPaletteRecipe({ classNames: { content: "min-h-40" } });

    expect(own.content).toBe(`${commandPaletteRecipe().content} min-h-40`);
    expect(own.body).toBe(commandPaletteRecipe().body);
  });
});
