import {
  classesOfRecipe,
  cssOfRecipe,
  recipeConflicts,
} from "./recipe-conflicts.ts";
import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";
import { compileTailwind } from "@gom/vitest-config/tailwind";

import { colorTokensOf, unmeasuredTints } from "./theme-checks.ts";
import type { ClassRecipe } from "./recipe-conflicts.ts";
import { modulesAt } from "@gom/vitest-config/modules";
import { recipesIn } from "./every-recipe.ts";
import { wrongTransitions } from "./motion-checks.ts";

/** The modules that can define a recipe: every source of the core but the tests. */
const files = filesUnder("packages/core/src").filter(
  (file: string) => !file.endsWith(".test.ts"),
);
const sources = files.map((file: string) => readText(file));

/** Every recipe that a module of the core exports, by its name. */
const RECIPES = recipesIn(await modulesAt(files));

/** The color tokens, as the stylesheet names them. */
const tokens = colorTokensOf(readText("packages/core/styles.css"));

const build = await compileTailwind(
  readText("packages/core/styles.css") +
    readText("packages/core/themes/jade.css"),
);

/** The name of each recipe that a source defines, with `cva` or with `sva`, whether its type leaves it room on the line or not. */
const defined = sources.flatMap(
  (source: string) =>
    source.match(/(?<=\bconst )\w+(?=(?::[^=]*)?\s*=\s+[cs]va\()/gu) ?? [],
);

/** Some names in the order of the alphabet, as the sources are read. */
function byName(names: readonly string[]): readonly string[] {
  return names.toSorted((one: string, other: string) =>
    one.localeCompare(other, "en"),
  );
}

describe("the recipes", () => {
  it("are each exported by a module, so that each is checked", () => {
    expect(Object.keys(RECIPES)).not.toHaveLength(0);
    expect(byName(defined)).toStrictEqual(byName(Object.keys(RECIPES)));
  });

  it("are each named for their component, as `buttonRecipe`", () => {
    expect(
      defined.filter((name: string) => !name.endsWith("Recipe")),
    ).toStrictEqual([]);
  });

  it.each(Object.entries(RECIPES))(
    "%s sets each property of an element in one place",
    (_name: string, recipe: ClassRecipe) => {
      expect(recipeConflicts(recipe, build)).toStrictEqual([]);
    },
  );

  it("give a token only an opacity whose contrast the themes are measured at", () => {
    const classes = Object.values(RECIPES).flatMap((recipe: ClassRecipe) =>
      classesOfRecipe(recipe),
    );

    expect(unmeasuredTints(classes.join(" "), tokens)).toStrictEqual([]);
  });

  it("cast no shadow of Tailwind's own, which is the same at every height", () => {
    const stock = /(?:^|:)shadow(?:-(?:2xs|xs|sm|md|lg|xl|2xl))?$/u;
    const classes = Object.values(RECIPES).flatMap((recipe: ClassRecipe) =>
      classesOfRecipe(recipe).flatMap((name: string) => name.split(/\s+/u)),
    );

    expect(classes.filter((name: string) => stock.test(name))).toStrictEqual(
      [],
    );
  });

  it.each(Object.entries(RECIPES))(
    "%s changes over time only a transform, an opacity or a color, and the width of a sidebar",
    (name: string, recipe: ClassRecipe) => {
      const css = cssOfRecipe(recipe, build);

      expect(wrongTransitions(css, name)).toStrictEqual([]);
    },
  );
});
