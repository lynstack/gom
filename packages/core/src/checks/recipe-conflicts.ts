/**
 * Whether a recipe sets each CSS property of an element in one place.
 * Classes are joined without tailwind-merge, so two classes that set one
 * property leave the winner to the stylesheet's order.
 *
 * Two classes that Tailwind composes are one place: either may win, to the
 * same effect (`composes`). Two classes under different variants are
 * taken for two places, though both variants may hold at once, as
 * `hover:` and `aria-pressed:` do: the check does not see those.
 */

import { conditionOf, declaredBy, rulesIn } from "./class-css.ts";
import type { Setter } from "./composing.ts";
import { composes } from "./composing.ts";
import { longhandsOf } from "./longhands.ts";

/** Writes the CSS of some classes: Tailwind, compiled with the library's stylesheet. */
type Build = (classes: readonly string[]) => string;

/** A `cva` or `sva` recipe, whatever its variants. */
type ClassRecipe = ((props: never) => unknown) & {
  readonly variantOptions: Readonly<Record<string, readonly string[]>>;
};

/** Whether `value` is a recipe: a function that names the options of its variants. */
function isRecipe(value: unknown): value is ClassRecipe {
  return typeof value === "function" && "variantOptions" in value;
}

/** The classes of each element of a recipe, by its name, for one selection: `element` for `cva`, each slot for `sva`. */
type Parts = readonly (readonly [string, string])[];

/** One option of each variant of a recipe, by the variant's name. */
type Selection = Readonly<Record<string, string>>;

function withOption(
  selection: Selection,
  variant: string,
  option: string,
): Selection {
  return { ...selection, [variant]: option };
}

/** Every selection that a recipe can make: each option of each variant, crossed. */
function selectionsOf(recipe: ClassRecipe): readonly Selection[] {
  let all: readonly Selection[] = [{}];
  for (const [variant, options] of Object.entries(recipe.variantOptions)) {
    all = all.flatMap((selection: Selection) =>
      options.map((option: string) => withOption(selection, variant, option)),
    );
  }
  return all;
}

/** The classes that a recipe gives each element for one selection: one element for `cva`, a slot each for `sva`. */
function classesOf(recipe: ClassRecipe, selection: Selection): Parts {
  const result: unknown = Reflect.apply(recipe, undefined, [selection]);
  if (typeof result === "string") {
    return [["element", result]];
  }
  return Object.entries(result ?? {}).flatMap(
    ([slot, classes]: readonly [string, unknown]) =>
      typeof classes === "string" ? [[slot, classes] as const] : [],
  );
}

/** A class of an element, with what its rules declare: each property by the name it is written with. */
type Declared = readonly [string, ReadonlyMap<string, string>];

/**
 * A class that marks an element for the variants of others, `group` for
 * `group-hover:` and `peer` for `peer-checked:`, named or not
 * (`group/row`). Tailwind writes nothing for it, on purpose.
 */
const MARK = /^(?:group|peer)(?:\/[\w-]+)?$/u;

/** A property that a class sets, under its variants: `hover|background-color` for `hover:bg-accent`. */
interface Placed {
  readonly key: string;
  readonly setter: Setter;
}

/** Each property that `className` sets with what it `declared`, as longhands, under its variants. */
function placedBy(
  className: string,
  declared: ReadonlyMap<string, string>,
): readonly Placed[] {
  return [...declared.keys()].flatMap((name: string) =>
    longhandsOf(name).map((property: string): Placed => ({
      key: `${conditionOf(className)}|${property}`,
      setter: { className, declared, name },
    })),
  );
}

/** One line for each of `earlier` that sets what `later` sets, and that Tailwind does not compose with it. */
function conflictsWith(
  later: Placed,
  earlier: readonly Placed[],
): readonly string[] {
  return earlier
    .filter(
      (other: Placed) =>
        other.key === later.key &&
        other.setter.className !== later.setter.className &&
        !composes(other.setter, later.setter),
    )
    .map(
      (other: Placed) =>
        `${other.setter.className} and ${later.setter.className} both set ${later.key}`,
    );
}

/** The faults among the classes of one element: an unknown class, and two that set one property. */
function conflictsIn(
  element: string,
  classes: string,
  build: Build,
): readonly string[] {
  const list = classes
    .split(/\s+/u)
    .filter((name: string) => name !== "" && !MARK.test(name));
  const css = build(list);
  const declared = list.map(
    (className: string) => [className, declaredBy(css, className)] as const,
  );
  const unknown = declared
    .filter(([, properties]: Readonly<Declared>) => properties.size === 0)
    .map(
      ([className]: Readonly<Declared>) =>
        `Tailwind writes nothing for ${className}`,
    );
  const placed = declared.flatMap(
    ([className, properties]: Readonly<Declared>) =>
      placedBy(className, properties),
  );
  const conflicts = placed.flatMap((later: Placed, at: number) =>
    conflictsWith(later, placed.slice(0, at)),
  );
  return [...unknown, ...conflicts].map(
    (fault: string) => `${element}: ${fault}`,
  );
}

/**
 * One line for each fault of `recipe`, empty when it has none, over every
 * selection of its variants: two classes of one element that set one CSS
 * property under the same variants, unless Tailwind composes them, and a
 * class that Tailwind writes nothing for.
 *
 * @param build Tailwind compiled with the stylesheet the classes are
 *   written for, so that its tokens resolve as they do in a page.
 */
function recipeConflicts(recipe: ClassRecipe, build: Build): readonly string[] {
  const found = selectionsOf(recipe).flatMap((selection: Selection) =>
    classesOf(recipe, selection).flatMap(
      ([element, classes]: readonly [string, string]) =>
        conflictsIn(element, classes, build),
    ),
  );
  return [...new Set(found)];
}

/** Every class that `recipe` gives any element, over every selection of its variants, once. */
function classesOfRecipe(recipe: ClassRecipe): readonly string[] {
  const classes = selectionsOf(recipe).flatMap((selection: Selection) =>
    classesOf(recipe, selection).flatMap(
      ([, written]: readonly [string, string]) => written.split(/\s+/u),
    ),
  );
  return [...new Set(classes)].filter((name: string) => name !== "");
}

/**
 * The CSS that `build` writes for the classes of `recipe`, and for no
 * other: Tailwind's compiler keeps every class it was ever asked for, so
 * what `build` returns holds the classes of each call before too.
 */
function cssOfRecipe(recipe: ClassRecipe, build: Build): string {
  const classes = classesOfRecipe(recipe);
  return rulesIn(build(classes), classes);
}

/** The classes that `recipe` gives each element, by its name, for each selection of its variants. */
function partsOfRecipe(recipe: ClassRecipe): readonly Parts[] {
  return selectionsOf(recipe).map((selection: Selection) =>
    classesOf(recipe, selection),
  );
}

export {
  classesOfRecipe,
  cssOfRecipe,
  isRecipe,
  partsOfRecipe,
  recipeConflicts,
};
export type { Build, ClassRecipe, Parts };
