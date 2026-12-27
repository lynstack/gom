import assert from "node:assert/strict";
import { test } from "node:test";

import { classesByRecipe, filesOfProse, unreadClasses } from "./classes.ts";

/** What a recipe is to this script: a function that names its variants' options. */
function recipeOf(
  classes: Readonly<Record<string, string>>,
): (props: { readonly size: string }) => string {
  return Object.assign(
    (props: { readonly size: string }): string =>
      `flex ${classes[props.size] ?? ""}`,
    { variantOptions: { size: Object.keys(classes) } },
  );
}

test("the classes of each recipe that a module exports, over every option", () => {
  const exports = {
    button: recipeOf({ lg: "h-12 px-5", md: "h-10 px-4" }),
    contrast: (): number => 1,
    name: "button",
  };
  assert.deepEqual(
    [...classesByRecipe(exports)],
    [["button", ["flex", "h-12", "px-5", "h-10", "px-4"]]],
  );
});

test("a module that exports no recipe has no class to read", () => {
  assert.deepEqual([...classesByRecipe({ name: "button" })], []);
});

test("every class that Tailwind read passes", () => {
  const recipes = new Map([["button", ["flex", "h-10"]]]);
  assert.deepEqual(unreadClasses(recipes, ["h-10", "flex", "p-4"]), []);
});

test("a class that Tailwind did not read fails, with its recipe", () => {
  const recipes = new Map([
    ["button", ["flex", "h-10"]],
    ["field", ["border-input"]],
  ]);
  assert.deepEqual(unreadClasses(recipes, ["flex"]), [
    "button: Tailwind did not read h-10.",
    "field: Tailwind did not read border-input.",
  ]);
});

test("the built modules are what Tailwind may read", () => {
  assert.deepEqual(
    filesOfProse(["/host/dist/button/button.js", "/host/dist/parts-1a2b.js"]),
    [],
  );
});

test("a declaration or a source map that Tailwind read fails, each by its path", () => {
  assert.deepEqual(
    filesOfProse([
      "/host/dist/button/button.js",
      "/host/dist/button/button.d.ts",
      "/host/dist/button/button.js.map",
    ]),
    [
      "Tailwind read /host/dist/button/button.d.ts, which is no built module: narrow the stylesheet's @source.",
      "Tailwind read /host/dist/button/button.js.map, which is no built module: narrow the stylesheet's @source.",
    ],
  );
});
