import { describe, expect, it } from "vitest";

import type {
  RadioGroupOrientation,
  RadioGroupPart,
  RadioGroupVariant,
} from "./radio-group.ts";
import { radioGroupRecipe } from "./radio-group.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a radio group, one by one, in a look. */
function classesOf(
  part: RadioGroupPart,
  variant?: RadioGroupVariant,
  orientation?: RadioGroupOrientation,
): readonly string[] {
  return radioGroupRecipe({ orientation, variant })[part].split(" ");
}

/** What a part wears inside a group that is disabled as a whole. */
const DIMMED = "in-disabled:opacity-50";

const VARIANTS = ["list", "card"] as const;

describe("the recipe of a radio group", () => {
  it("gives classes to each part, by the name Ark UI gives it, and to nothing else", () => {
    expect(Object.keys(radioGroupRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "helperText",
      "list",
      "item",
      "itemHiddenInput",
      "itemControl",
      "indicator",
      "itemContent",
      "itemText",
      "itemDescription",
      "errorText",
    ]);
  });

  it("is a list in a column when nothing is said, with its label shown", () => {
    expect(radioGroupRecipe()).toStrictEqual(
      radioGroupRecipe({
        labelHidden: false,
        orientation: "vertical",
        variant: "list",
      }),
    );
  });

  it("draws the words of the group as a text field draws its own, each dimmed in a group that is disabled", () => {
    const field = textFieldRecipe();
    const group = radioGroupRecipe();

    expect(group.text).toBe(field.text);
    expect(group.label).toBe(`${field.label} ${DIMMED}`);
    expect(group.helperText).toBe(`${field.helperText} ${DIMMED}`);
    expect(group.errorText).toBe(`${field.errorText} ${DIMMED}`);
  });

  it("is a column 6 px apart at 14 px, never wider than its place, which a disabled choice does not dim", () => {
    expect(classesOf("root")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "gap-1.5",
      "text-sm",
    ]);
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = radioGroupRecipe();
    const hidden = radioGroupRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it.each(VARIANTS)(
    "as a %s, makes each choice a mark that its circle and its dot read the input's state from, and hides the input from the eye alone",
    (variant: RadioGroupVariant) => {
      expect(classesOf("item", variant)).toStrictEqual(
        expect.arrayContaining([
          "group",
          "relative",
          "flex",
          "cursor-pointer",
          "items-start",
          "gap-2.5",
        ]),
      );
      expect(classesOf("itemHiddenInput", variant)).toStrictEqual(["sr-only"]);
    },
  );

  it.each(VARIANTS)(
    "as a %s, draws a circle of 16 px in card edged in input, level with the first line, and a dot of 6 px that is all edge",
    (variant: RadioGroupVariant) => {
      expect(classesOf("itemControl", variant)).toStrictEqual(
        expect.arrayContaining([
          "mt-0.5",
          "size-4",
          "shrink-0",
          "rounded-full",
          "border",
          "border-input",
          "bg-card",
        ]),
      );
      expect(classesOf("indicator", variant)).toStrictEqual([
        "hidden",
        "size-0",
        "rounded-full",
        "border-3",
        "border-primary-foreground",
        "group-has-checked:block",
      ]);
    },
  );

  it.each(VARIANTS)(
    "as a %s, fills the circle of the choice that holds in primary, keeps its edge for forced colors, and shows its dot",
    (variant: RadioGroupVariant) => {
      expect(classesOf("itemControl", variant)).toStrictEqual(
        expect.arrayContaining([
          "group-has-checked:border-transparent",
          "group-has-checked:bg-primary",
        ]),
      );
      expect(classesOf("indicator", variant)).toContain(
        "group-has-checked:block",
      );
    },
  );

  it.each(VARIANTS)(
    "as a %s, edges each empty circle of an invalid group in destructive",
    (variant: RadioGroupVariant) => {
      expect(classesOf("itemControl", variant)).toContain(
        "in-aria-invalid:group-not-has-checked:border-destructive",
      );
    },
  );

  it.each(VARIANTS)(
    "as a %s, dims a choice that is disabled to half, which takes no pointer",
    (variant: RadioGroupVariant) => {
      expect(classesOf("item", variant)).toStrictEqual(
        expect.arrayContaining([
          "has-disabled:opacity-50",
          "has-disabled:pointer-events-none",
        ]),
      );
    },
  );

  it("sets the label of a choice at weight 500 and its description at 400 in muted-foreground, 2 px apart, and breaks a word too long for a line", () => {
    expect(classesOf("itemContent")).toStrictEqual([
      "flex",
      "min-w-0",
      "flex-col",
      "gap-0.5",
    ]);
    expect(classesOf("itemText")).toStrictEqual([
      "font-medium",
      "wrap-anywhere",
    ]);
    expect(classesOf("itemDescription")).toStrictEqual([
      "font-normal",
      "wrap-anywhere",
      "text-muted-foreground",
    ]);
  });

  describe("as a list", () => {
    it("makes a choice a line of 32 px, and of 44 px on a coarse pointer, with no edge and no fill", () => {
      expect(classesOf("item", "list")).toStrictEqual([
        "group",
        "relative",
        "flex",
        "cursor-pointer",
        "items-start",
        "has-disabled:pointer-events-none",
        "has-disabled:opacity-50",
        "gap-2.5",
        "py-1.5",
        "pointer-coarse:py-3",
      ]);
    });

    it("gives the circle the fill of what is hovered, unless its choice holds, and the ring, 2 px wide and 2 px away", () => {
      expect(classesOf("itemControl", "list")).toStrictEqual(
        expect.arrayContaining([
          "group-hover:group-not-has-checked:bg-accent",
          "group-has-focus-visible:outline-2",
          "group-has-focus-visible:outline-offset-2",
          "group-has-focus-visible:outline-ring",
        ]),
      );
    });
  });

  describe("as cards", () => {
    it("makes a choice a box of 48 px with one line: 13 px above and below, 12 px at each side, an edge in input and a corner of 14 px", () => {
      expect(classesOf("item", "card")).toStrictEqual(
        expect.arrayContaining([
          "rounded-xl",
          "border",
          "border-input",
          "bg-card",
          "px-3",
          "py-3.25",
        ]),
      );
    });

    it("gives the box of the choice that holds an edge in primary and a tint of it, and the box of any other the fill of what is hovered", () => {
      expect(classesOf("item", "card")).toStrictEqual(
        expect.arrayContaining([
          "has-checked:border-primary",
          "has-checked:bg-primary/10",
          "not-has-checked:hover:bg-accent",
        ]),
      );
    });

    it("shows the ring around the box, and leaves the circle as it is under a pointer and under the focus", () => {
      expect(classesOf("item", "card")).toStrictEqual(
        expect.arrayContaining([
          "has-focus-visible:outline-2",
          "has-focus-visible:outline-offset-2",
          "has-focus-visible:outline-ring",
        ]),
      );
      expect(
        classesOf("itemControl", "card").filter((name: string) =>
          /hover|focus/u.test(name),
        ),
      ).toStrictEqual([]);
    });

    it("lets each box of a row grow from 144 px, so that all are as wide", () => {
      expect(classesOf("item", "card")).toStrictEqual(
        expect.arrayContaining(["min-w-0", "flex-1", "basis-36"]),
      );
    });
  });

  it.each<[RadioGroupVariant, RadioGroupOrientation, readonly string[]]>([
    ["list", "vertical", ["grid", "gap-x-5"]],
    ["list", "horizontal", ["flex", "flex-wrap", "gap-x-5"]],
    ["card", "vertical", ["grid", "gap-2"]],
    ["card", "horizontal", ["flex", "flex-wrap", "gap-2"]],
  ])(
    "as a %s, %s, lays its choices out as %j",
    (
      variant: RadioGroupVariant,
      orientation: RadioGroupOrientation,
      drawn: readonly string[],
    ) => {
      expect(classesOf("list", variant, orientation)).toStrictEqual([...drawn]);
    },
  );

  it("changes only the fill and the edge of a circle and of a box over time, over 150 ms", () => {
    const transition = "[transition:background-color_150ms,border-color_150ms]";

    expect(classesOf("itemControl")).toContain(transition);
    expect(classesOf("item", "card")).toContain(transition);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = radioGroupRecipe();
    const placed = radioGroupRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
