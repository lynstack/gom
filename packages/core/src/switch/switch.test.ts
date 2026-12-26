import { describe, expect, it } from "vitest";

import type { SwitchPart } from "./switch.ts";
import { switchRecipe } from "./switch.ts";

/** The classes of one part of a switch, one by one. */
function classesOf(part: SwitchPart): readonly string[] {
  return switchRecipe()[part].split(" ");
}

describe("the recipe of a switch", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(switchRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "hiddenInput",
      "control",
      "thumb",
    ]);
  });

  it("makes the row a mark that the track and the thumb read the input's state from", () => {
    expect(classesOf("root")).toContain("group");
    expect(classesOf("root")).toContain("relative");
    expect(classesOf("hiddenInput")).toStrictEqual(["sr-only"]);
  });

  it.each<[string, SwitchPart, readonly string[]]>([
    ["off", "control", ["border-input", "bg-card"]],
    [
      "off and hovered",
      "control",
      ["group-hover:group-not-has-checked:bg-accent"],
    ],
    [
      "on",
      "control",
      ["group-has-checked:border-transparent", "group-has-checked:bg-primary"],
    ],
    [
      "on and hovered",
      "control",
      ["group-hover:group-has-checked:bg-primary/90"],
    ],
    ["off", "thumb", ["bg-muted-foreground"]],
    [
      "on",
      "thumb",
      [
        "group-has-checked:bg-primary-foreground",
        "group-has-checked:translate-x-5",
      ],
    ],
    [
      "on, read right to left,",
      "thumb",
      ["rtl:group-has-checked:-translate-x-5"],
    ],
  ])(
    "%s, the %s is drawn with %j",
    (_state: string, part: SwitchPart, drawn: readonly string[]) => {
      expect(classesOf(part)).toStrictEqual(expect.arrayContaining([...drawn]));
    },
  );

  it("draws a track 44 px by 24 px, and a thumb of 16 px that is all edge, 3 px inside the track's", () => {
    expect(classesOf("control")).toStrictEqual(
      expect.arrayContaining(["h-6", "w-11", "shrink-0", "border", "p-0.75"]),
    );
    expect(classesOf("thumb")).toStrictEqual(
      expect.arrayContaining(["size-4", "border-8", "border-transparent"]),
    );
  });

  it("sets the label at weight 500 and the description at 400 in muted-foreground, both at 14 px, and breaks a word too long for its line", () => {
    expect(classesOf("root")).toContain("text-sm");
    expect(classesOf("label")).toStrictEqual(["font-medium", "wrap-anywhere"]);
    expect(classesOf("helperText")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-muted-foreground",
    ]);
    expect(classesOf("text")).toContain("min-w-0");
  });

  it("shows the focus ring around the track for the keyboard, 2 px wide and 2 px away", () => {
    expect(classesOf("control")).toStrictEqual(
      expect.arrayContaining([
        "group-has-focus-visible:outline-2",
        "group-has-focus-visible:outline-offset-2",
        "group-has-focus-visible:outline-ring",
      ]),
    );
  });

  it("dims the row and takes no pointer for the attribute and for aria-disabled, so that only a row that can be turned gives under a press", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "has-disabled:opacity-50",
        "has-disabled:pointer-events-none",
        "has-aria-disabled:opacity-50",
        "has-aria-disabled:pointer-events-none",
      ]),
    );
  });

  it("gives under a press only while it is not busy: Firefox presses the row with Space held on its input, which takes no pointer", () => {
    expect(classesOf("control")).toContain(
      "motion-safe:group-not-has-aria-disabled:group-active:scale-97",
    );
    expect(classesOf("control")).not.toContain(
      "motion-safe:group-active:scale-97",
    );
  });

  it("makes the row 44 px tall at least on a coarse pointer", () => {
    expect(classesOf("root")).toContain("pointer-coarse:py-2.5");
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = switchRecipe();
    const placed = switchRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
