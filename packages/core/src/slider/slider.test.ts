import { describe, expect, it } from "vitest";

import type { SliderPart } from "./slider.ts";
import { sliderRecipe } from "./slider.ts";

/** The classes of one part of a slider, one by one. */
function classesOf(part: SliderPart, labelHidden = false): readonly string[] {
  return sliderRecipe({ labelHidden })[part].split(" ");
}

describe("the recipe of a slider", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(sliderRecipe())).toStrictEqual([
      "root",
      "text",
      "label",
      "valueText",
      "helperText",
      "control",
      "track",
      "range",
      "rail",
      "thumb",
      "hiddenInput",
    ]);
  });

  it("draws a round track of 6 px in border, filled in primary, which cuts what stands before its start", () => {
    expect(classesOf("track")).toStrictEqual(
      expect.arrayContaining([
        "h-1.5",
        "w-full",
        "rounded-full",
        "bg-border",
        "overflow-hidden",
      ]),
    );
    expect(classesOf("range")).toStrictEqual(
      expect.arrayContaining(["size-full", "bg-primary"]),
    );
  });

  it("draws a thumb of 20 px in card edged in primary, 24 px on a coarse pointer, and starts its rail at that width", () => {
    expect(classesOf("thumb")).toStrictEqual(
      expect.arrayContaining([
        "size-5",
        "pointer-coarse:size-6",
        "rounded-full",
        "border-2",
        "border-primary",
        "bg-card",
      ]),
    );
    expect(classesOf("rail")).toStrictEqual(
      expect.arrayContaining(["start-5", "pointer-coarse:start-6", "end-0"]),
    );
  });

  it.each(["[&::-webkit-slider-thumb]", "[&::-moz-range-thumb]"])(
    "gives the native thumb %s the size of the one it draws, as tall as the control",
    (thumb: string) => {
      expect(classesOf("hiddenInput")).toStrictEqual(
        expect.arrayContaining([
          `${thumb}:w-5`,
          `pointer-coarse:${thumb}:w-6`,
          `${thumb}:h-full`,
        ]),
      );
    },
  );

  it("lays the native input over the whole control, where the eye does not see it", () => {
    expect(classesOf("hiddenInput")).toStrictEqual(
      expect.arrayContaining(["absolute", "inset-0", "size-full", "opacity-0"]),
    );
  });

  it("makes the control 24 px tall, and 44 px on a coarse pointer", () => {
    expect(classesOf("control")).toStrictEqual(
      expect.arrayContaining([
        "group",
        "relative",
        "h-6",
        "pointer-coarse:h-11",
      ]),
    );
  });

  it("grows the thumb while it is held, over 120 ms, but not with reduced motion, and moves it with no transition", () => {
    expect(
      classesOf("thumb").filter((name: string) =>
        /transition|scale-/u.test(name),
      ),
    ).toStrictEqual([
      "[transition:background-color_150ms,scale_120ms_ease-out]",
      "motion-safe:group-active:scale-120",
    ]);
    expect(
      [...classesOf("rail"), ...classesOf("range")].filter((name: string) =>
        name.includes("transition"),
      ),
    ).toStrictEqual([]);
  });

  it("shows the focus ring around the thumb for the keyboard, 2 px wide and 2 px away", () => {
    expect(classesOf("thumb")).toStrictEqual(
      expect.arrayContaining([
        "group-has-focus-visible:outline-2",
        "group-has-focus-visible:outline-offset-2",
        "group-has-focus-visible:outline-ring",
      ]),
    );
  });

  it("dims whole when its input is disabled, and its control takes no pointer then", () => {
    expect(classesOf("root")).toContain("has-disabled:opacity-50");
    expect(classesOf("control")).toContain("has-disabled:pointer-events-none");
  });

  it("breaks a word too long for its line in the label and the description, and never the value", () => {
    expect(classesOf("label")).toStrictEqual([
      "min-w-0",
      "font-medium",
      "wrap-anywhere",
    ]);
    expect(classesOf("helperText")).toContain("wrap-anywhere");
    expect(classesOf("valueText")).toStrictEqual([
      "ms-auto",
      "shrink-0",
      "tabular-nums",
    ]);
  });

  it("hides the label from the eye alone, and nothing else", () => {
    expect(classesOf("label", true)).toStrictEqual(["sr-only"]);
    expect({
      ...sliderRecipe({ labelHidden: true }),
      label: "",
    }).toStrictEqual({ ...sliderRecipe(), label: "" });
  });

  it("has an edge and a fill of its own in forced colors", () => {
    expect(classesOf("track")).toContain("forced-colors:outline-1");
    expect(classesOf("range")).toContain("forced-colors:bg-[Highlight]");
  });

  it("adds the caller's classes to a part after its own, and leaves the others as they are", () => {
    const plain = sliderRecipe();
    const placed = sliderRecipe({ classNames: { root: "max-w-80" } });

    expect(placed.root).toBe(`${plain.root} max-w-80`);
    expect({ ...placed, root: plain.root }).toStrictEqual(plain);
  });
});
