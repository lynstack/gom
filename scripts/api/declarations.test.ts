import assert from "node:assert/strict";
import { test } from "node:test";

import {
  apiOf,
  arkModulesIn,
  ownModules,
  typesBySubpath,
} from "./declarations.ts";

test("an entry of exports that has types is an entry of the API", () => {
  const types = typesBySubpath({
    "./color": { default: "./dist/color/color.js", types: "./dist/color/color.d.ts" },
    "./package.json": "./package.json",
    "./styles.css": "./styles.css",
  });
  assert.deepEqual([...types], [["./color", "./dist/color/color.d.ts"]]);
});

test("a package with no exports has no entry", () => {
  assert.deepEqual([...typesBySubpath(undefined)], []);
});

test("the API names each entry by the subpath an app imports, in their order", () => {
  const api = apiOf("@lynstack/gom-core", [
    { declarations: "export { b };\n", subpath: "./recipes/button" },
    { declarations: "export { a };\n", subpath: "./color" },
  ]);
  assert.equal(
    api,
    "// @lynstack/gom-core/color\nexport { a };\n\n// @lynstack/gom-core/recipes/button\nexport { b };\n",
  );
});

test("the API leaves out doc comments and the source map, and keeps the rest", () => {
  const api = apiOf("@lynstack/gom-core", [
    {
      declarations: [
        "/**",
        " * The contrast of two colors.",
        " */",
        "declare function contrast(one: string, other: string): number;",
        "interface Options {",
        "  /** The alpha, 0 to 1. */",
        "  alpha: number;",
        "}",
        "export { contrast };",
        "//# sourceMappingURL=color.d.ts.map",
        "",
      ].join("\n"),
      subpath: "./color",
    },
  ]);
  assert.equal(
    api,
    [
      "// @lynstack/gom-core/color",
      "declare function contrast(one: string, other: string): number;",
      "interface Options {",
      "  alpha: number;",
      "}",
      "export { contrast };",
      "",
    ].join("\n"),
  );
});

test("the modules of its own package that declarations take from are named once each, as written", () => {
  const declarations = [
    'import { ReactNode } from "react";',
    'import { DialogBody } from "./dialog-body.js";',
    'import { DialogPartProps } from "./dialog-part-props.js";',
    'export { helper } from "../shared/helper.js";',
    'import { DialogBody as Again } from "./dialog-body.js";',
    'import { dialogRecipe } from "@lynstack/gom-core/dialog";',
  ].join("\n");
  assert.deepEqual(ownModules(declarations), [
    "./dialog-body.js",
    "./dialog-part-props.js",
    "../shared/helper.js",
  ]);
});

test("declarations that take from no module of their package name none", () => {
  assert.deepEqual(ownModules('import { ReactNode } from "react";\n'), []);
});

test("a type taken from Ark UI, or from what it is built on, is found in an API", () => {
  const api = [
    'import { ReactNode } from "react";',
    'import { DialogRootProps } from "@ark-ui/react/dialog";',
    'import type { Api } from "@zag-js/dialog";',
    'export { Portal } from "@ark-ui/react/portal";',
  ].join("\n");
  assert.deepEqual(arkModulesIn(api), [
    "@ark-ui/react/dialog",
    "@zag-js/dialog",
    "@ark-ui/react/portal",
  ]);
});

test("a module of Ark UI that an API imports for nothing it names is found too", () => {
  const api = [
    'import "@ark-ui/react/toast";',
    "import '@zag-js/toast';",
    'import { ToastOptions } from "./toast-options.js";',
    'type Loaded = typeof import("@ark-ui/react/menu");',
  ].join("\n");
  assert.deepEqual(arkModulesIn(api), [
    "@ark-ui/react/toast",
    "@zag-js/toast",
    "@ark-ui/react/menu",
  ]);
});

test("an API that takes from React and from the library alone takes nothing from Ark UI", () => {
  const api = [
    'import { ReactNode } from "react";',
    'import { dialogRecipe } from "@lynstack/gom-core/dialog";',
    "// The Dialog of @ark-ui/react is not named in a type.",
  ].join("\n");
  assert.deepEqual(arkModulesIn(api), []);
});
