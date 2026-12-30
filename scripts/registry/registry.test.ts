import assert from "node:assert/strict";
import { test } from "node:test";

import {
  casesModule,
  iconsModule,
  orderProblems,
  pagesModule,
} from "./registry.ts";

test("the cases of each component are a module that the site loads only for a page that draws one, by the component's name, in the order of the alphabet", () => {
  const module = casesModule(["switch", "icon-button", "badge"]);
  assert.ok(module.startsWith('"use client";\n'));
  // No module of cases is imported where the site starts: each is
  // imported by the function that draws a case of it.
  assert.equal(/^import .*cases\.tsx/mu.test(module), false);
  assert.deepEqual(module.match(/await import\("[^"]+"\)/gu), [
    'await import("@cases/badge/badge.cases.tsx")',
    'await import("@cases/icon-button/icon-button.cases.tsx")',
    'await import("@cases/switch/switch.cases.tsx")',
  ]);
  assert.deepEqual(module.match(/^ {2}\S+: dynamic\(/gmu), [
    "  badge: dynamic(",
    '  "icon-button": dynamic(',
    "  switch: dynamic(",
  ]);
});

test("the pages of the components are imported in the order of the alphabet, and listed under the heading of their group, in the order given", () => {
  const module = pagesModule([
    { components: ["switch", "icon-button"], name: "Forms" },
    { components: ["badge"], name: "Data display" },
  ]);
  assert.deepEqual(module.match(/^import [A-Z].*$/gmu), [
    'import Badge from "@docs/components/badge.md";',
    'import IconButton from "@docs/components/icon-button.md";',
    'import Switch from "@docs/components/switch.md";',
  ]);
  assert.ok(
    module.includes(
      `[
  {
    name: "Forms",
    pages: [
      { Content: Switch, slug: "components/switch" },
      { Content: IconButton, slug: "components/icon-button" },
    ],
  },
  {
    name: "Data display",
    pages: [
      { Content: Badge, slug: "components/badge" },
    ],
  },
];`,
    ),
  );
});

test("an order that names each page once has no problem", () => {
  assert.deepEqual(
    orderProblems(["switch", "badge"], ["badge", "switch"], "page"),
    [],
  );
});

test("a page that the order leaves out, a name with no page and a name written twice are each a problem", () => {
  assert.deepEqual(
    orderProblems(["switch", "card", "switch"], ["badge", "switch"], "page"),
    [
      "the page badge is not in the order",
      "the order names card, which has no page",
      "the order names switch twice",
    ],
  );
  assert.deepEqual(orderProblems(["x"], ["copy"], "icon"), [
    "the icon copy is not in the order",
    "the order names x, which has no icon",
  ]);
});

test("each icon is imported by its own path, and held after the name of its module, in the order of the alphabet", () => {
  const module = iconsModule(["x", "chevron-down"]);
  assert.deepEqual(module.match(/^import \{ \w+Icon \}.*$/gmu), [
    'import { ChevronDownIcon } from "@lynstack/gom-react/icons/chevron-down";',
    'import { XIcon } from "@lynstack/gom-react/icons/x";',
  ]);
  assert.deepEqual(module.match(/^ {2}\["[^"]+", \w+\],$/gmu), [
    '  ["chevron-down", ChevronDownIcon],',
    '  ["x", XIcon],',
  ]);
});
