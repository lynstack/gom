import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";

import { ARK_NAMES } from "./ark-names.ts";
import type { Names } from "./control-ark-names.ts";
import { modulesAt } from "@gom/vitest-config/modules";

/** The sources of the binding, each by its path from the root of the repository. */
const SOURCES = "packages/react/src";
const sources = new Set(filesUnder(SOURCES));

/** Whether `value` holds fields that can be read by name. */
function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}

/** The source of the module that an entry of `exports` names, `./dist/button/button.entry.js`: none for a stylesheet. */
function sourcesOf(target: unknown): readonly string[] {
  const built = isRecord(target) ? target["default"] : undefined;
  const module =
    typeof built === "string"
      ? built.replace(/^\.\/dist\//u, "").replace(/\.js$/u, "")
      : "";
  return [`${SOURCES}/${module}.ts`, `${SOURCES}/${module}.tsx`].filter(
    (file: string) => sources.has(file),
  );
}

const manifest: unknown = JSON.parse(readText("packages/react/package.json"));
const exported = isRecord(manifest) ? manifest["exports"] : undefined;

/** The entries of the binding that are modules, as `exports` of its package names them, and the source of each. */
const named = Object.values(isRecord(exported) ? exported : {}).filter(
  (target: unknown) => isRecord(target),
);
const files = named.flatMap((target: unknown) => sourcesOf(target));

/** What each entry of the binding hands on. */
const entries = await modulesAt(files);

/** Whether `value` is a recipe, as an entry hands one on: a function that takes no more than its variants. */
function isRecipe(value: unknown): value is () => unknown {
  return typeof value === "function";
}

/** The parts that `value` gives classes to, when it is a recipe of several: none for a recipe of one element. */
function partsOf(value: unknown): readonly string[] {
  const classes = isRecipe(value) ? value() : undefined;
  return isRecord(classes) ? Object.keys(classes) : [];
}

/**
 * The parts of each recipe that gives classes to several, by the name
 * of the recipe, as the entries of the binding hand the recipes on. It
 * is read from the entries, so a recipe that a new entry hands on is
 * here without being listed.
 */
const RECIPE_PARTS: Readonly<Record<string, readonly string[]>> =
  Object.fromEntries(
    entries
      .flatMap((entry: Readonly<Record<string, unknown>>) =>
        Object.entries(entry),
      )
      .filter(([name]: readonly [string, unknown]) => name.endsWith("Recipe"))
      .map(
        ([name, recipe]: readonly [string, unknown]) =>
          [name, partsOf(recipe)] as const,
      )
      .filter(
        ([, parts]: readonly [string, readonly string[]]) => parts.length > 0,
      ),
  );

/** Some names in the order of the alphabet. */
function byName(names: readonly string[]): readonly string[] {
  return names.toSorted((one: string, other: string) =>
    one.localeCompare(other, "en"),
  );
}

describe("the parts of the recipes", () => {
  it("are read from the one source of each entry of the binding", () => {
    expect(named).not.toHaveLength(0);
    expect(files).toHaveLength(named.length);
  });

  it("are named for every recipe of several parts that an entry hands on, and for no other", () => {
    expect(byName(Object.keys(ARK_NAMES))).toStrictEqual(
      byName(Object.keys(RECIPE_PARTS)),
    );
  });

  it.each(Object.entries(ARK_NAMES))(
    "of %s have the names Ark UI gives them, but for those it has no name for",
    (recipe: string, names: Names) => {
      const known = new Set([...names.ark, ...names.own]);

      expect(RECIPE_PARTS[recipe]).not.toHaveLength(0);
      expect(
        RECIPE_PARTS[recipe]?.filter((part: string) => !known.has(part)),
      ).toStrictEqual([]);
    },
  );

  it.each(Object.entries(ARK_NAMES))(
    "of %s give no name of our own to a part that Ark UI names",
    (_recipe: string, names: Names) => {
      expect(
        names.own.filter((part: string) => names.ark.includes(part)),
      ).toStrictEqual([]);
    },
  );
});
