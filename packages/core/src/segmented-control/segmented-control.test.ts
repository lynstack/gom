import { describe, expect, it } from "vitest";

import type {
  SegmentedControlPart,
  SegmentedControlSize,
} from "./segmented-control.ts";
import { segmentedControlRecipe } from "./segmented-control.ts";
import { textFieldRecipe } from "#src/text-field/text-field.ts";

/** The classes of one part of a segmented control, one by one, at a size. */
function classesOf(
  part: SegmentedControlPart,
  size?: SegmentedControlSize,
): readonly string[] {
  return segmentedControlRecipe({ size })[part].split(" ");
}

/** The classes of `one` that `other` has not. */
function only(one: string, other: string): readonly string[] {
  return one
    .split(" ")
    .filter((name: string) => !other.split(" ").includes(name));
}

const SIZES = ["sm", "compact", "md"] as const;

describe("the recipe of a segmented control", () => {
  it("gives classes to each part, by the name Ark UI gives it, and to nothing else", () => {
    expect(Object.keys(segmentedControlRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "list",
      "item",
      "itemHiddenInput",
      "itemText",
    ]);
  });

  it("is 40 px tall when nothing is said, with its label shown", () => {
    expect(segmentedControlRecipe()).toStrictEqual(
      segmentedControlRecipe({ labelHidden: false, size: "md" }),
    );
  });

  it("is as wide as its words need and never wider than its place, with its label 6 px above the track", () => {
    expect(classesOf("root")).toStrictEqual([
      "inline-flex",
      "max-w-full",
      "min-w-0",
      "flex-col",
      "gap-1.5",
      "text-sm",
    ]);
  });

  it("draws its label as a text field draws its own, dimmed in a control that is disabled", () => {
    const field = textFieldRecipe();
    const control = segmentedControlRecipe();

    expect(control.text).toBe(field.text);
    expect(control.label).toBe(`${field.label} in-disabled:opacity-50`);
    expect(control.label.split(" ")).toContain("wrap-anywhere");
  });

  it("hides its label from the eye alone, and leaves no gap where it was", () => {
    const shown = segmentedControlRecipe();
    const hidden = segmentedControlRecipe({ labelHidden: true });

    expect(hidden.label).toBe("sr-only");
    expect(hidden.text).toBe("contents");
    expect({ ...hidden, label: shown.label, text: shown.text }).toStrictEqual(
      shown,
    );
  });

  it.each(SIZES)(
    "at %s, draws the track as a row in card with the edge of a control, 2 px between two segments",
    (size: SegmentedControlSize) => {
      expect(classesOf("list", size)).toStrictEqual(
        expect.arrayContaining([
          "flex",
          "gap-0.5",
          "border",
          "border-input",
          "bg-card",
        ]),
      );
    },
  );

  it.each<[SegmentedControlSize, readonly string[], readonly string[]]>([
    ["md", ["rounded-lg", "p-0.75"], ["min-h-8", "gap-2", "px-3", "py-1.5"]],
    [
      "compact",
      ["rounded-md", "p-0.5"],
      ["min-h-7.5", "gap-1.5", "px-3", "py-1.25"],
    ],
    [
      "sm",
      ["rounded-md", "p-px"],
      ["min-h-7", "gap-1.5", "px-2.5", "py-1", "text-xs/4.5"],
    ],
  ])(
    "at %s, gives the track %j and each segment %j, with the corner of what sits in a control",
    (
      size: SegmentedControlSize,
      track: readonly string[],
      segment: readonly string[],
    ) => {
      expect(classesOf("list", size)).toStrictEqual(
        expect.arrayContaining([...track]),
      );
      expect(classesOf("item", size)).toStrictEqual(
        expect.arrayContaining([...segment, "rounded-sm"]),
      );
    },
  );

  it.each(SIZES)(
    "at %s, shows the ring around the whole track for the keyboard, 2 px wide and 2 px away",
    (size: SegmentedControlSize) => {
      expect(classesOf("list", size)).toStrictEqual(
        expect.arrayContaining([
          "has-focus-visible:outline-2",
          "has-focus-visible:outline-offset-2",
          "has-focus-visible:outline-ring",
        ]),
      );
      expect(
        classesOf("item", size).filter((name: string) =>
          name.includes("focus"),
        ),
      ).toStrictEqual([]);
    },
  );

  it("sets a segment's word at weight 500 in muted-foreground, at its middle, and in foreground under a pointer unless it holds", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining([
        "items-center",
        "justify-center",
        "text-center",
        "font-medium",
        "text-muted-foreground",
        "not-has-checked:hover:text-foreground",
      ]),
    );
  });

  it("gives the segment that holds a tint of primary, its word in primary, and an edge that only forced colors draws", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining([
        "has-checked:bg-primary/10",
        "has-checked:text-primary",
        "has-checked:outline-1",
        "has-checked:-outline-offset-1",
        "has-checked:outline-transparent",
      ]),
    );
  });

  it("muted, draws the track in muted with an edge that only forced colors draws, and the segment that holds in card, raised by a faint edge and a shadow", () => {
    const outline = segmentedControlRecipe({ variant: "outline" });
    const muted = segmentedControlRecipe({ variant: "muted" });

    expect(segmentedControlRecipe()).toStrictEqual(outline);
    expect(only(muted.list, outline.list)).toStrictEqual([
      "border-transparent",
      "bg-muted",
    ]);
    expect(only(muted.item, outline.item)).toStrictEqual([
      "has-checked:bg-card",
      "has-checked:text-foreground",
      "has-checked:shadow-raised",
      "has-checked:outline-border",
    ]);
    expect({
      ...muted,
      item: outline.item,
      list: outline.list,
    }).toStrictEqual(outline);
  });

  it("lets each segment take the room its words need, and never less than its longest word, so that no word is cut or broken", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining(["flex", "flex-auto"]),
    );
    expect(segmentedControlRecipe().itemText).toBe("");
    expect(
      classesOf("item").filter((name: string) =>
        /nowrap|truncate|overflow|min-w-0|wrap-/u.test(name),
      ),
    ).toStrictEqual([]);
  });

  it("scrolls a row whose words do not fit sideways in its track, with no bar drawn, in a WebKit that lacks scrollbar-width too", () => {
    expect(classesOf("list")).toStrictEqual(
      expect.arrayContaining([
        "overflow-x-auto",
        "[scrollbar-width:none]",
        "[&::-webkit-scrollbar]:hidden",
      ]),
    );
  });

  it("hides the input from the eye alone, in its segment", () => {
    expect(classesOf("itemHiddenInput")).toStrictEqual(["sr-only"]);
    expect(classesOf("item")).toContain("relative");
  });

  it.each(SIZES)(
    "at %s, makes each segment 44 px each way at least on a coarse pointer",
    (size: SegmentedControlSize) => {
      expect(classesOf("item", size)).toStrictEqual(
        expect.arrayContaining([
          "pointer-coarse:min-h-11",
          "pointer-coarse:min-w-11",
        ]),
      );
    },
  );

  it("dims a segment that is disabled to half, which takes no pointer, and the edge of a track that is disabled as a whole", () => {
    expect(classesOf("item")).toStrictEqual(
      expect.arrayContaining([
        "has-disabled:opacity-50",
        "has-disabled:pointer-events-none",
      ]),
    );
    expect(classesOf("list")).toContain("in-disabled:border-input/50");
  });

  it("changes only the color of a word and the fill of a segment over time, over 150 ms: nothing slides", () => {
    expect(classesOf("item")).toContain(
      "[transition:color_150ms,background-color_150ms]",
    );
    expect(
      Object.values(segmentedControlRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) => /translate|transition/u.test(name)),
    ).toStrictEqual(["[transition:color_150ms,background-color_150ms]"]);
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = segmentedControlRecipe();
    const placed = segmentedControlRecipe({ classNames: { root: "w-full" } });

    expect(placed.root).toBe(`${plain.root} w-full`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
