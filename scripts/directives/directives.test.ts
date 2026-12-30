import assert from "node:assert/strict";
import { test } from "node:test";

import {
  lostDirectives,
  recipesBehindDirective,
  startsWithDirective,
} from "./directives.ts";

/** Enough repeats that a pattern which tries each way to split them never ends. */
const MANY = 40;

const SOURCE = '"use client";\n\nimport { useState } from "react";\n';

test("a module starts with the directive after comments, in either quote", () => {
  assert.equal(startsWithDirective(SOURCE), true);
  assert.equal(startsWithDirective("'use client';\n"), true);
  assert.equal(
    startsWithDirective('/** A switch. */\n// And its thumb.\n"use client";\n'),
    true,
  );
});

test("a directive after a statement, or in a comment, is not one", () => {
  assert.equal(
    startsWithDirective('import { a } from "a";\n"use client";\n'),
    false,
  );
  assert.equal(startsWithDirective('// "use client";\nexport {};\n'), false);
  assert.equal(startsWithDirective('const text = "use client";\n'), false);
});

test("a module of many comments and no directive is read in one pass", () => {
  assert.equal(startsWithDirective("/***/".repeat(MANY)), false);
  assert.equal(startsWithDirective(`/*${"*//*".repeat(MANY)}`), false);
});

test("a built file that kept the directive of its source passes", () => {
  assert.deepEqual(
    lostDirectives([
      {
        built: "packages/react/dist/switch/switch.js",
        builtText: '"use client";\nimport { jsx } from "react/jsx-runtime";\n',
        source: "packages/react/src/switch/switch.tsx",
        sourceText: SOURCE,
      },
    ]),
    [],
  );
});

test("a module with no directive asks nothing of its built file", () => {
  assert.deepEqual(
    lostDirectives([
      {
        built: "packages/core/dist/button/button.js",
        builtText: undefined,
        source: "packages/core/src/button/button.ts",
        sourceText: "export {};\n",
      },
    ]),
    [],
  );
});

test("a built file that lost the directive fails, with both files", () => {
  assert.deepEqual(
    lostDirectives([
      {
        built: "packages/react/dist/switch/switch.js",
        builtText: 'import { jsx } from "react/jsx-runtime";\n',
        source: "packages/react/src/switch/switch.tsx",
        sourceText: SOURCE,
      },
    ]),
    [
      'packages/react/src/switch/switch.tsx starts with "use client", and packages/react/dist/switch/switch.js does not.',
    ],
  );
});

test("a module with the directive that the build did not write fails", () => {
  assert.deepEqual(
    lostDirectives([
      {
        built: "packages/react/dist/switch/thumb.js",
        builtText: undefined,
        source: "packages/react/src/switch/thumb.tsx",
        sourceText: SOURCE,
      },
    ]),
    [
      'packages/react/src/switch/thumb.tsx starts with "use client", and the build wrote no packages/react/dist/switch/thumb.js.',
    ],
  );
});

test("an entry that starts with the directive and hands on a recipe fails, by the name an app imports", () => {
  assert.deepEqual(
    recipesBehindDirective([
      {
        built: "packages/react/dist/button/button.js",
        builtText:
          '"use client";\nimport { buttonRecipe as recipe } from "@lynstack/gom-core/button";\nexport { Button, recipe as buttonRecipe };\n',
        subpath: "./button",
      },
    ]),
    [
      'packages/react/dist/button/button.js (./button) starts with "use client" and exports buttonRecipe, which a server could then not call.',
    ],
  );
});

test("an entry with no directive may hand on a recipe, and one with it may hand on components", () => {
  assert.deepEqual(
    recipesBehindDirective([
      {
        built: "packages/react/dist/button/button.entry.js",
        builtText:
          'import { Button } from "./button.js";\nimport { buttonRecipe } from "@lynstack/gom-core/button";\nexport { Button, buttonRecipe };\n',
        subpath: "./button",
      },
      {
        built: "packages/react/dist/dialog/dialog-body.js",
        builtText: '"use client";\nexport { DialogBody };\n',
        subpath: "./dialog-body",
      },
    ]),
    [],
  );
});
