import type { ClassRecipe } from "./recipe-conflicts.ts";
import { isRecipe } from "./recipe-conflicts.ts";

/** A recipe with the name that a module exports it by. */
type Named = readonly [string, ClassRecipe];

/**
 * Every recipe that `modules` export, by the name it is exported with,
 * each once. The tests hand it every module of the core, as the disk
 * holds them, so a recipe is checked from the day its module exists: no
 * list names it.
 */
function recipesIn(
  modules: readonly Readonly<Record<string, unknown>>[],
): Readonly<Record<string, ClassRecipe>> {
  return Object.fromEntries(
    modules
      .flatMap((exported: Readonly<Record<string, unknown>>) =>
        Object.entries(exported),
      )
      .flatMap(([name, value]: readonly [string, unknown]): readonly Named[] =>
        isRecipe(value) ? [[name, value]] : [],
      ),
  );
}

export { recipesIn };
