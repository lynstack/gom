import { cva, sva } from "@lynstack/class-recipe";
import { describe, expect, it } from "vitest";
import { compileTailwind } from "@gom/vitest-config/tailwind";
import { readText } from "@gom/vitest-config/files";

import {
  classesOfRecipe,
  cssOfRecipe,
  partsOfRecipe,
  recipeConflicts,
} from "./recipe-conflicts.ts";

const build = await compileTailwind(
  readText("packages/core/styles.css") +
    readText("packages/core/themes/jade.css"),
);

describe(classesOfRecipe, () => {
  it("names every class of every selection, once", () => {
    const recipe = cva({
      base: "flex",
      variants: {
        size: { md: "h-10", sm: "h-8" },
        tone: { plain: "bg-card", strong: "bg-primary hover:bg-primary/90" },
      },
    });

    expect(classesOfRecipe(recipe)).toStrictEqual([
      "flex",
      "h-10",
      "bg-card",
      "bg-primary",
      "hover:bg-primary/90",
      "h-8",
    ]);
  });
});

describe(partsOfRecipe, () => {
  it("gives the classes of one element, for each selection", () => {
    const recipe = cva({
      base: "flex",
      variants: { size: { md: "h-10", sm: "h-8" } },
    });

    expect(partsOfRecipe(recipe)).toStrictEqual([
      [["element", "flex h-10"]],
      [["element", "flex h-8"]],
    ]);
  });

  it("gives the classes of each part by its name", () => {
    const recipe = sva({
      base: { root: "flex" },
      slots: ["root", "item"],
      variants: { tone: { plain: { item: "bg-card" } } },
    });

    expect(partsOfRecipe(recipe)).toStrictEqual([
      [
        ["root", "flex"],
        ["item", "bg-card"],
      ],
    ]);
  });
});

describe(recipeConflicts, () => {
  it("finds nothing in a recipe that sets each property in one place", () => {
    const recipe = cva({
      base: "inline-flex border px-4",
      variants: {
        tone: {
          plain: "border-input bg-card hover:bg-accent",
          strong: "border-transparent bg-primary hover:bg-primary/90",
        },
      },
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it("finds a property that the base and a variant both set", () => {
    const recipe = cva({
      base: "border border-input",
      variants: { invalid: { false: "", true: "border-destructive" } },
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([
      "element: border-input and border-destructive both set |border-block-start-color",
      "element: border-input and border-destructive both set |border-inline-end-color",
      "element: border-input and border-destructive both set |border-block-end-color",
      "element: border-input and border-destructive both set |border-inline-start-color",
    ]);
  });

  it.each([
    ["p-4 ps-2", "p-4 and ps-2 both set |padding-inline-start"],
    ["px-4 pl-2", "px-4 and pl-2 both set |padding-inline-start"],
    ["py-2 pt-1", "py-2 and pt-1 both set |padding-block-start"],
    ["inset-0 start-2", "inset-0 and start-2 both set |inset-inline-start"],
    [
      "border-x-2 border-e",
      "border-x-2 and border-e both set |border-inline-end-width",
    ],
    [
      "rounded-lg rounded-tl-none",
      "rounded-lg and rounded-tl-none both set |border-start-start-radius",
    ],
  ])("finds that %s set one side or corner", (base: string, fault: string) => {
    expect(recipeConflicts(cva({ base, variants: {} }), build)).toContain(
      `element: ${fault}`,
    );
  });

  it("takes two sides of one box as two places", () => {
    const recipe = cva({
      base: "px-4 py-2 ms-2 mt-1 rounded-s-lg",
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it("takes the same property under other variants as another place", () => {
    const recipe = cva({
      base: "min-h-8 pointer-coarse:min-h-11 bg-card hover:bg-accent",
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it("finds two classes that set one property under the same variants", () => {
    const recipe = cva({
      base: "hover:bg-accent",
      variants: { tone: { strong: "hover:bg-primary/90" } },
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([
      "element: hover:bg-accent and hover:bg-primary/90 both set hover|background-color",
    ]);
  });

  it.each([
    [
      "a transition with its duration and its easing",
      "transition-colors duration-150 ease-out",
    ],
    ["a shadow with a ring and its color", "shadow-md ring-2 ring-ring"],
    [
      "a shadow and a ring with their inset forms",
      "shadow-md ring-2 inset-shadow-sm inset-ring",
    ],
    ["a move on each axis", "translate-x-2 translate-y-1"],
    ["a scale on each axis", "scale-x-95 scale-y-95"],
    [
      "the stops of a gradient",
      "bg-linear-to-r from-primary via-accent to-card",
    ],
    ["two filters", "blur-sm brightness-50"],
    ["two forms of figures", "tabular-nums slashed-zero"],
  ])(
    "takes %s for one place, which Tailwind composes: %s",
    (_what: string, base: string) => {
      expect(recipeConflicts(cva({ base, variants: {} }), build)).toStrictEqual(
        [],
      );
    },
  );

  it("takes what Tailwind composes for one place in either order", () => {
    const recipe = cva({
      base: "ease-out duration-150 transition-colors to-card via-accent from-primary",
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it.each([
    [
      "duration-150 duration-200",
      [
        "duration-150 and duration-200 both set |--tw-duration",
        "duration-150 and duration-200 both set |transition-duration",
      ],
    ],
    [
      "transition-colors duration-150 duration-200",
      [
        "duration-150 and duration-200 both set |--tw-duration",
        "duration-150 and duration-200 both set |transition-duration",
      ],
    ],
    [
      "shadow-md ring-2 shadow-lg",
      ["shadow-md and shadow-lg both set |--tw-shadow"],
    ],
    ["ring-2 ring-4", ["ring-2 and ring-4 both set |--tw-ring-shadow"]],
    [
      "translate-x-2 translate-y-1 translate-x-4",
      ["translate-x-2 and translate-x-4 both set |--tw-translate-x"],
    ],
    [
      "from-primary to-card from-accent",
      ["from-primary and from-accent both set |--tw-gradient-from"],
    ],
    [
      "transition-colors transition-opacity",
      [
        "transition-colors and transition-opacity both set |transition-property",
      ],
    ],
    [
      "transition-colors [transition-duration:150ms]",
      [
        "transition-colors and [transition-duration:150ms] both set |transition-duration",
      ],
    ],
    ["size-4 h-4", ["size-4 and h-4 both set |height"]],
  ])(
    "finds in %s what Tailwind does not compose",
    (base: string, faults: readonly string[]) => {
      expect(recipeConflicts(cva({ base, variants: {} }), build)).toStrictEqual(
        faults.map((fault: string) => `element: ${fault}`),
      );
    },
  );

  it("finds a duration beside the shorthand of a transition, which sets one too", () => {
    const recipe = cva({
      base: "[transition:color_150ms] duration-200",
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([
      "element: [transition:color_150ms] and duration-200 both set |transition-duration",
    ]);
  });

  it("does not see two variants that can hold at once: each is a place of its own", () => {
    const recipe = cva({
      base: "hover:bg-accent aria-pressed:bg-primary/10",
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it("takes a class that the base and a variant both write for one class", () => {
    const recipe = cva({
      base: "flex bg-card",
      variants: { tone: { plain: "bg-card" } },
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([]);
  });

  it("finds a class that Tailwind writes nothing for", () => {
    const recipe = cva({ base: "bg-crad", variants: {} });

    expect(recipeConflicts(recipe, build)).toStrictEqual([
      "element: Tailwind writes nothing for bg-crad",
    ]);
  });

  it.each(["group", "peer", "group/row", "peer/field"])(
    "takes %s as a mark for the variants of other elements, which writes nothing on purpose",
    (mark: string) => {
      const recipe = sva({
        base: { root: mark, track: "bg-card group-hover:bg-accent" },
        slots: ["root", "track"],
        variants: {},
      });

      expect(recipeConflicts(recipe, build)).toStrictEqual([]);
    },
  );

  it.each(["grop", "group-", "groups", "peer/"])(
    "finds %s, which is no mark and writes nothing",
    (written: string) => {
      const recipe = cva({ base: written, variants: {} });

      expect(recipeConflicts(recipe, build)).toStrictEqual([
        `element: Tailwind writes nothing for ${written}`,
      ]);
    },
  );

  it("names the slot of a slot recipe", () => {
    const recipe = sva({
      base: { root: "flex", thumb: "size-4 h-5" },
      slots: ["root", "thumb"],
      variants: {},
    });

    expect(recipeConflicts(recipe, build)).toStrictEqual([
      "thumb: size-4 and h-5 both set |height",
    ]);
  });
});

describe(cssOfRecipe, () => {
  const recipe = cva({
    base: "flex hover:bg-accent",
    variants: { tone: { strong: "bg-card" } },
  });

  it("holds the rules of each class of the recipe", () => {
    const css = cssOfRecipe(recipe, build);

    expect(css).toContain("display: flex;");
    expect(css).toContain("background-color: var(--accent);");
    expect(css).toContain("background-color: var(--card);");
  });

  it("holds no rule of a class that was built before, which Tailwind's compiler keeps", () => {
    build(["transition-all", "flex-col", "bg-primary"]);

    const css = cssOfRecipe(recipe, build);

    expect(build([])).toContain("transition-property: all;");
    expect(css).not.toContain("transition");
    expect(css).not.toContain("flex-direction");
    expect(css).not.toContain("var(--primary)");
  });
});
