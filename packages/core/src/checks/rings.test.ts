import { describe, expect, it } from "vitest";

import { filesUnder, readText } from "@gom/vitest-config/files";

import type { ClassRecipe } from "./recipe-conflicts.ts";
import type { Holders } from "./ring-checks.ts";
import { RING_HOLDERS } from "./ring-holders.ts";
import { colorTokensOf } from "./theme-checks.ts";
import { modulesAt } from "@gom/vitest-config/modules";
import { partsOfRecipe } from "./recipe-conflicts.ts";
import { recipesIn } from "./every-recipe.ts";
import { ringFaults } from "./ring-checks.ts";

const tokens = colorTokensOf(readText("packages/core/styles.css"));

/** Every recipe that a module of the core exports, by its name. */
const RECIPES = recipesIn(
  await modulesAt(
    filesUnder("packages/core/src").filter(
      (file: string) => !file.endsWith(".test.ts"),
    ),
  ),
);

/** Each recipe, by its name, with what is stated of the parts that hold its rings. */
const recipes = Object.entries(RECIPES).map(
  ([name, recipe]: readonly [string, ClassRecipe]) =>
    [name, recipe, RING_HOLDERS[name] ?? {}] as const,
);

describe("the focus rings of the recipes", () => {
  it.each(recipes)(
    "%s draws each on a ground that the themes measure the ring on",
    (_name: string, recipe: ClassRecipe, holders: Holders) => {
      expect(ringFaults(partsOfRecipe(recipe), holders, tokens)).toStrictEqual(
        [],
      );
    },
  );

  it("have their holders stated for a recipe that exists", () => {
    expect(
      Object.keys(RING_HOLDERS).filter((name: string) => !(name in RECIPES)),
    ).toStrictEqual([]);
  });
});
