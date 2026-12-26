import { describe, expect, it } from "vitest";

import type { StatusScreenPart, StatusScreenVariant } from "./status-screen.ts";
import { statusScreenRecipe } from "./status-screen.ts";

/** The classes of one part of a status screen, one by one. */
function classesOf(
  part: StatusScreenPart,
  props?: Parameters<typeof statusScreenRecipe>[0],
): readonly string[] {
  return statusScreenRecipe(props)[part].split(" ");
}

/** The classes of the circle that give it its colors: its fill, and the color of its icon. */
function colorsOf(variant?: StatusScreenVariant): readonly string[] {
  return classesOf("indicator", { variant }).filter((name: string) =>
    /^(?:bg|text)-/u.test(name),
  );
}

describe("the recipe of a status screen", () => {
  it("gives classes to each part, and to nothing else", () => {
    expect(Object.keys(statusScreenRecipe())).toStrictEqual([
      "root",
      "indicator",
      "title",
      "description",
      "action",
      "body",
    ]);
  });

  it("is neutral when nothing is chosen", () => {
    expect(statusScreenRecipe()).toStrictEqual(
      statusScreenRecipe({ variant: "neutral" }),
    );
  });

  it.each<[StatusScreenVariant, readonly string[]]>([
    ["neutral", ["bg-muted", "text-muted-foreground"]],
    ["primary", ["bg-primary/10", "text-primary"]],
    ["destructive", ["bg-destructive/10", "text-destructive"]],
  ])(
    "as %s fills the circle and colors its icon with %j, and nothing else",
    (variant: StatusScreenVariant, colors: readonly string[]) => {
      expect(colorsOf(variant)).toStrictEqual([...colors]);
    },
  );

  it("draws a circle of 48 px that never shrinks, with an edge that only forced colors shows", () => {
    expect(classesOf("indicator")).toStrictEqual(
      expect.arrayContaining([
        "size-12",
        "shrink-0",
        "rounded-full",
        "place-items-center",
        "border",
        "border-transparent",
      ]),
    );
  });

  it("is a column in the middle of its place, 576 px wide at most, that takes the room a column leaves it", () => {
    expect(classesOf("root")).toStrictEqual(
      expect.arrayContaining([
        "mx-auto",
        "flex",
        "w-full",
        "max-w-xl",
        "grow",
        "flex-col",
        "items-center",
        "justify-center",
        "text-center",
      ]),
    );
  });

  it("keeps 64 px above and below, and 16 px at each side", () => {
    expect(
      classesOf("root").filter((name: string) => /^p[xy]?-/u.test(name)),
    ).toStrictEqual(["px-4", "py-16"]);
  });

  it("fades in, and moves in no other way", () => {
    expect(
      Object.values(statusScreenRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) => /animate|transition|duration/u.test(name)),
    ).toStrictEqual(["animate-status-screen-in"]);
  });

  it("writes the title 16 px under the circle, at 20 px on a 28 px line and weight 600, in lines of even length", () => {
    expect(classesOf("title")).toStrictEqual(
      expect.arrayContaining([
        "mt-4",
        "text-xl/7",
        "font-semibold",
        "text-balance",
        "wrap-break-word",
        "max-w-full",
      ]),
    );
  });

  it("shows the ring on the title for the keyboard alone, 2 px wide and 2 px away", () => {
    expect(
      classesOf("title").filter((name: string) => name.includes("outline")),
    ).toStrictEqual([
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ]);
  });

  it("writes the description 8 px under the title, 448 px wide at most, as secondary text", () => {
    expect(classesOf("description")).toStrictEqual([
      "mt-2",
      "max-w-md",
      "text-sm",
      "text-pretty",
      "text-muted-foreground",
    ]);
  });

  it("lays the actions 24 px under the words, 8 px apart, in the middle, and lets them wrap", () => {
    expect(classesOf("action")).toStrictEqual([
      "mt-6",
      "flex",
      "w-full",
      "flex-wrap",
      "justify-center",
      "gap-2",
    ]);
  });

  it("lays what was kept 24 px under the actions, as wide as the screen, from the start", () => {
    expect(classesOf("body")).toStrictEqual(["mt-6", "w-full", "text-start"]);
  });

  it("does not clip: no accent of the title is cut", () => {
    expect(
      Object.values(statusScreenRecipe())
        .join(" ")
        .split(" ")
        .filter((name: string) =>
          /^(?:overflow|truncate|line-clamp)/u.test(name),
        ),
    ).toStrictEqual([]);
  });

  it("adds the caller's classes to a part after its own", () => {
    expect(
      statusScreenRecipe({ classNames: { root: "col-span-2" } }).root,
    ).toBe(`${statusScreenRecipe().root} col-span-2`);
  });
});
