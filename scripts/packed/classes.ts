/**
 * What an app's Tailwind must find in the packed packages: every class of
 * every recipe that a package exports, in the built modules alone.
 */
import {
  classesOfRecipe,
  isRecipe,
} from "../../packages/core/src/checks/recipe-conflicts.ts";

/** Every class of each recipe among the exports of a module, by the name it is exported with. */
function classesByRecipe(
  exports: Readonly<Record<string, unknown>>,
): ReadonlyMap<string, readonly string[]> {
  return new Map(
    Object.entries(exports).flatMap(
      ([name, value]: readonly [string, unknown]) =>
        isRecipe(value) ? [[name, classesOfRecipe(value)] as const] : [],
    ),
  );
}

/**
 * One line for each class of `recipes` that is not among `read`, the
 * classes that Tailwind read in the packages: a class it did not read is a
 * class it writes no CSS for.
 */
function unreadClasses(
  recipes: ReadonlyMap<string, readonly string[]>,
  read: readonly string[],
): readonly string[] {
  const found = new Set(read);
  return [...recipes].flatMap(
    ([recipe, classes]: readonly [string, readonly string[]]) =>
      classes
        .filter((name: string) => !found.has(name))
        .map((name: string) => `${recipe}: Tailwind did not read ${name}.`),
  );
}

/**
 * One line for each of `files`, those that Tailwind read in the packages,
 * that is no built module: a type declaration or a source map holds the
 * sources' comments, and Tailwind writes a utility for each word of
 * prose that names one, such as `shadow` or `transform`.
 */
function filesOfProse(files: readonly string[]): readonly string[] {
  return files
    .filter((file: string) => !file.endsWith(".js"))
    .map(
      (file: string) =>
        `Tailwind read ${file}, which is no built module: narrow the stylesheet's @source.`,
    );
}

export { classesByRecipe, filesOfProse, unreadClasses };
