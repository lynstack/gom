import assert from "node:assert/strict";
import { test } from "node:test";

import { componentLinks, entriesTable } from "./lists.ts";

const COMPONENTS = [
  { name: "button", title: "Button" },
  { name: "icon-button", title: "IconButton" },
];

test("the components are links to their pages, one to a line, as the file that holds them reaches the pages", () => {
  assert.equal(
    componentLinks(COMPONENTS, "README.md", "docs/components"),
    "[Button](docs/components/button.md) ·\n[IconButton](docs/components/icon-button.md)",
  );
  assert.equal(
    componentLinks(COMPONENTS, "docs/README.md", "docs/components"),
    "[Button](components/button.md) ·\n[IconButton](components/icon-button.md)",
  );
});

test("the entries of a package are a row each, in their order: a module with the values it exports, a stylesheet and a theme with what they are", () => {
  assert.equal(
    entriesTable("@lynstack/gom", [
      { subpath: "./button", values: ["Button", "buttonRecipe"] },
      { subpath: "./styles.css", values: [] },
      { subpath: "./themes/jade.css", values: [] },
    ]),
    [
      "| Entry | Holds |",
      "| --- | --- |",
      "| `@lynstack/gom/button` | `Button`, `buttonRecipe` |",
      "| `@lynstack/gom/styles.css` | The stylesheet |",
      "| `@lynstack/gom/themes/jade.css` | The theme `jade`: an app imports one |",
    ].join("\n"),
  );
});
