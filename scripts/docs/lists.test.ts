import assert from "node:assert/strict";
import { test } from "node:test";

import {
  catalogList,
  componentLinks,
  entriesTable,
  iconsIn,
  iconsTable,
  pagesList,
} from "./lists.ts";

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

test("the catalog names each entry with its values and what its page says first, and says when it has no page", () => {
  assert.equal(
    catalogList([
      {
        lead: "A button acts.",
        name: "button",
        values: ["Button", "buttonRecipe"],
      },
      { lead: undefined, name: "announce", values: ["announce"] },
    ]),
    "- `button` (`Button`, `buttonRecipe`): A button acts.\n- `announce` (`announce`): No component and no page: its types say what it does.",
  );
});

test("the pages are an item each, by their file, with what they say first", () => {
  assert.equal(
    pagesList([{ file: "guides/forms.md", lead: "A form." }]),
    "- `guides/forms.md`: A form.",
  );
});

test("the icons of a package are one row, where the first of them stands, which counts them", () => {
  assert.equal(
    entriesTable("@lynstack/gom", [
      { subpath: "./dialog", values: ["Dialog"] },
      { subpath: "./icons/check", values: ["CheckIcon"] },
      { subpath: "./icons/copy", values: ["CopyIcon"] },
      { subpath: "./kbd", values: ["Kbd"] },
    ]),
    [
      "| Entry | Holds |",
      "| --- | --- |",
      "| `@lynstack/gom/dialog` | `Dialog` |",
      "| `@lynstack/gom/icons/<name>` | One icon each, 2 in all, such as `CheckIcon` |",
      "| `@lynstack/gom/kbd` | `Kbd` |",
    ].join("\n"),
  );
});

test("the icons are a table with the component, the path and what each shows", () => {
  assert.equal(
    iconsTable([
      {
        component: "ChevronDownIcon",
        name: "chevron-down",
        shows: "An arrowhead down.",
      },
    ]),
    [
      "| Icon | Path | Shows |",
      "| --- | --- | --- |",
      "| `ChevronDownIcon` | `icons/chevron-down` | An arrowhead down. |",
    ].join("\n"),
  );
});

test("the icons are read back from their table, however wide its columns are, and from no other table", () => {
  const icons = [
    { component: "Heading2Icon", name: "heading-2", shows: "An H: a title." },
    {
      component: "ChevronDownIcon",
      name: "chevron-down",
      shows: "An arrowhead down: more.",
    },
  ];
  const wide = iconsTable(icons).replaceAll(" |", "    |");
  const other = "| `Button` | 14 px in `xs` |\n";

  assert.deepEqual(iconsIn(`${other}\n${iconsTable(icons)}\n`), icons);
  assert.deepEqual(iconsIn(wide), icons);
  assert.deepEqual(iconsIn(other), []);
});
