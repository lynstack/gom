import assert from "node:assert/strict";
import { test } from "node:test";

import {
  anatomyIn,
  anatomyProblems,
  componentsOf,
  importLine,
  partsOfRecipe,
  sectionsLacking,
  unframed,
  valuesOf,
} from "./components.ts";

const ENTRY = `/** What an app imports. */
export { Tabs } from "./tabs.tsx";
export { TabList } from "./tab-list.tsx";
export { TabPanel, Tab } from "./parts.tsx";
export type { TabsProps } from "./tabs.tsx";
export { tabsRecipe } from "@lynstack/gom-core/tabs";
`;

test("the components of an entry are the values it hands on, but for its recipe and its types, in the order of the alphabet", () => {
  assert.deepEqual(componentsOf(ENTRY), ["Tab", "TabList", "TabPanel", "Tabs"]);
});

test("the values of an entry are all it hands on but its types, its recipe among them, each under the name an app imports", () => {
  assert.deepEqual(valuesOf(ENTRY), [
    "Tab",
    "TabList",
    "TabPanel",
    "Tabs",
    "tabsRecipe",
  ]);
  assert.deepEqual(valuesOf("export { announce as say, mountAnnouncer };\n"), [
    "mountAnnouncer",
    "say",
  ]);
});

test("the components of a module that hands on its own are read too", () => {
  assert.deepEqual(
    componentsOf(
      "export { Badge, badgeRecipe };\nexport type { BadgeProps };\n",
    ),
    ["Badge"],
  );
});

test("the line of an import names the components and the path of their entry", () => {
  assert.equal(
    importLine(ENTRY, "tabs"),
    'import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";',
  );
});

const FRAMED =
  '# Tabs\n\nLead.\n\n<Import of="tabs">\n</Import>\n\n<Views>\n\n<Guide>\n\n## Usage\n\n<Rules>\n\n<Do example="tabs/sections">\n\nDo.\n\n</Do>\n\n<Dont example="tabs/values">\n\nNot.\n\n</Dont>\n\n</Rules>\n\n</Guide>\n\n<Spec>\n\n## Spec\n\n</Spec>\n\n</Views>\n';

test("a page with its import and its two views in their order lacks nothing", () => {
  assert.deepEqual(unframed(FRAMED, "tabs"), []);
});

test("a page lacks each tag that it does not hold, and the import of another component is not its own", () => {
  assert.deepEqual(
    unframed(FRAMED.replace("<Spec>", "").replace("</Spec>", ""), "tabs"),
    ["<Spec>", "</Spec>"],
  );
  assert.deepEqual(unframed(FRAMED, "menu"), ['<Import of="menu">']);
});

test("a page whose spec stands before its guide is not framed", () => {
  const swapped = FRAMED.replace("<Guide>", "<S>")
    .replace("<Spec>", "<Guide>")
    .replace("<S>", "<Spec>")
    .replace("</Guide>", "</S>")
    .replace("</Spec>", "</Guide>")
    .replace("</S>", "</Spec>");
  assert.deepEqual(unframed(swapped, "tabs"), ["its tags in their order"]);
});

const WHOLE =
  "# Tabs\n\n## Usage\n\n### When to use\n\n### When not to use\n\n### Do and don't\n\n## Examples\n\n### Sizes\n\n## Props\n\n## Keyboard interactions\n\n## Accessibility\n\n### Limitations\n\n## Spec\n\n### Form\n\n### Cases\n";

test("a page with every section in its order lacks none, whatever stands between them", () => {
  assert.deepEqual(sectionsLacking(WHOLE), []);
});

test("a page lacks each section that it names otherwise, or only in code", () => {
  const page = WHOLE.replace("## Keyboard interactions", "## Keyboard").replace(
    "### Limitations",
    "```md\n### Limitations\n```",
  );
  assert.deepEqual(sectionsLacking(page), [
    'the section "## Keyboard interactions"',
    'the section "### Limitations"',
  ]);
});

test("a page whose props stand before its examples lacks the order", () => {
  const page = WHOLE.replace("## Props\n\n", "").replace(
    "## Examples",
    "## Props\n\n## Examples",
  );
  assert.deepEqual(sectionsLacking(page), ["its sections in their order"]);
});

const RECIPE = `const tabsRecipe = sva({
  base: { root: "flex" },
  slots: ["root", "list", "trigger"],
  variants: {},
});`;

const ANATOMY = `## Anatomy

<Anatomy of="tabs" example="tabs/sections">

| Part      | From        | Element              | Is                      |
| --------- | ----------- | -------------------- | ----------------------- |
| \`root\`    | \`<Tabs>\`    | \`div\`                | The set.                |
| \`list\`    | \`<TabList>\` | \`div role="tablist"\` | The row, or the column. |
| \`trigger\` | \`<Tab>\`     | \`button\`             | One tab \\| a button.    |

\`\`\`tsx
<Tabs>
  <TabList />
</Tabs>
\`\`\`

</Anatomy>
`;

test("the parts of a recipe are its slots, in their order, and a recipe of one element has none", () => {
  assert.deepEqual(partsOfRecipe(RECIPE), ["root", "list", "trigger"]);
  assert.deepEqual(
    partsOfRecipe('const badgeRecipe = cva({ base: "flex" });'),
    [],
  );
});

test("the anatomy of a page is read from its table and its code", () => {
  assert.deepEqual(anatomyIn(ANATOMY), {
    code: "<Tabs>\n  <TabList />\n</Tabs>\n",
    example: "tabs/sections",
    of: "tabs",
    parts: [
      { element: "div", from: "<Tabs>", name: "root", says: "The set." },
      {
        element: 'div role="tablist"',
        from: "<TabList>",
        name: "list",
        says: "The row, or the column.",
      },
      {
        element: "button",
        from: "<Tab>",
        name: "trigger",
        says: "One tab | a button.",
      },
    ],
  });
  assert.equal(anatomyIn("# Button\n"), undefined);
});

test("a page that lists each part of its recipe once has nothing wrong", () => {
  assert.deepEqual(anatomyProblems(ANATOMY, "tabs", RECIPE), []);
  assert.deepEqual(anatomyProblems("# Badge\n", "badge", "cva()"), []);
});

test("a page is told of a part it leaves out, of one that is no part, of the anatomy of another component, and of an anatomy it lacks or should not have", () => {
  const more = RECIPE.replace('"trigger"', '"trigger", "content"');
  assert.deepEqual(anatomyProblems(ANATOMY, "tabs", more), [
    "lists no part content",
  ]);
  assert.deepEqual(
    anatomyProblems(ANATOMY, "tabs", RECIPE.replace(', "trigger"', "")),
    ["lists trigger, which is no part of its recipe, or is listed twice"],
  );
  assert.deepEqual(anatomyProblems(ANATOMY, "menu", RECIPE), [
    "has the anatomy of tabs",
  ]);
  assert.deepEqual(anatomyProblems("# Tabs\n", "tabs", RECIPE), [
    "has no <Anatomy>, and its recipe has parts",
  ]);
  assert.deepEqual(anatomyProblems(ANATOMY, "badge", "cva()"), [
    "has an anatomy, and its recipe has no parts",
  ]);
});
