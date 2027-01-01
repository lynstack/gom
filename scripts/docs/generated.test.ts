import assert from "node:assert/strict";
import { test } from "node:test";

import { holdsSources, written } from "./generated.ts";
import type { Sources } from "./generated.ts";

const sources: Sources = {
  catalog: (name: string) =>
    name === "gom" ? "- `button`: A button." : undefined,
  components: () => "[Button](docs/components/button.md)",
  entries: (name: string) => (name === "gom" ? "| Entry |" : undefined),
  example: (name: string) =>
    name === "button/sizes" ? "const sizes = 3;\n" : undefined,
  guides: () => "- `guides/forms.md`: Forms.",
  icons: (name: string) => (name === "gom" ? "| Icon |" : undefined),
  imported: (name: string) =>
    name === "button" ? 'import { Button } from "gom/button";' : undefined,
  module: (name: string) =>
    name === "button/words" ? "const WORDS = {};\n" : undefined,
  props: (name: string) => (name === "ButtonProps" ? "| Prop |" : undefined),
  rules: () => "- One rule.",
};

test("an example is written as the code of its file, and props as their table, whatever the region held", () => {
  const page =
    '# Button\n\n<Example name="button/sizes">\nold\n</Example>\n\n<Props of="ButtonProps">\n</Props>\n';
  assert.deepEqual(written(page, sources), {
    problems: [],
    text: '# Button\n\n<Example name="button/sizes">\n\n```tsx\nconst sizes = 3;\n```\n\n</Example>\n\n<Props of="ButtonProps">\n\n| Prop |\n\n</Props>\n',
  });
});

test("a module that examples import is written as the code of its file, and one that is missing is named", () => {
  assert.deepEqual(
    written(
      '<Source name="button/words">\nold\n</Source>\n<Source name="button/none">\n</Source>\n',
      sources,
    ),
    {
      problems: ["no module beside an example is named button/none"],
      text: '<Source name="button/words">\n\n```ts\nconst WORDS = {};\n```\n\n</Source>\n<Source name="button/none">\n</Source>\n',
    },
  );
});

test("the icons of a package are written as their table, and a package that has none is named", () => {
  assert.deepEqual(
    written(
      '<Icons of="gom">\n</Icons>\n<Icons of="none">\n</Icons>\n',
      sources,
    ),
    {
      problems: ["no package with icons is named none"],
      text: '<Icons of="gom">\n\n| Icon |\n\n</Icons>\n<Icons of="none">\n</Icons>\n',
    },
  );
});

test("the catalog, the rules and the guides of a skill are written between their comments, and a package that is missing is named", () => {
  assert.deepEqual(
    written(
      '<!-- catalog of="gom" -->\nold\n<!-- /catalog -->\n<!-- rules -->\n<!-- /rules -->\n<!-- guides -->\n<!-- /guides -->\n<!-- catalog of="none" -->\n<!-- /catalog -->\n',
      sources,
    ),
    {
      problems: ["no package is named none"],
      text: '<!-- catalog of="gom" -->\n\n- `button`: A button.\n\n<!-- /catalog -->\n<!-- rules -->\n\n- One rule.\n\n<!-- /rules -->\n<!-- guides -->\n\n- `guides/forms.md`: Forms.\n\n<!-- /guides -->\n<!-- catalog of="none" -->\n<!-- /catalog -->\n',
    },
  );
});

test("a page that is already written from its sources stays as it is", () => {
  const page =
    '<Example name="button/sizes">\n\n```tsx\nconst sizes = 3;\n```\n\n</Example>\n';
  assert.equal(written(page, sources).text, page);
});

test("a region whose source is missing is left as it was, and named", () => {
  const page =
    '<Example name="button/none">\nkept\n</Example>\n<Props of="NoProps">\nkept\n</Props>\n';
  assert.deepEqual(written(page, sources), {
    problems: [
      "no example is named button/none",
      "no source declares the props NoProps",
    ],
    text: page,
  });
});

test("a page with no region is left alone", () => {
  assert.deepEqual(written("# Page\n\nWords.\n", sources), {
    problems: [],
    text: "# Page\n\nWords.\n",
  });
});

test("the import of a component is written as its line of code, and one that the binding lacks is named", () => {
  assert.deepEqual(
    written(
      '<Import of="button">\n</Import>\n<Import of="none">\n</Import>\n',
      sources,
    ),
    {
      problems: ["no entry of the binding is named none"],
      text: '<Import of="button">\n\n```tsx\nimport { Button } from "gom/button";\n```\n\n</Import>\n<Import of="none">\n</Import>\n',
    },
  );
});

test("a list is written between its comments, whatever they held, and the comments are kept", () => {
  const page =
    '# Gom\n\n<!-- components -->\nold\n<!-- /components -->\n\n<!-- entries of="gom" -->\n<!-- /entries -->\n';
  assert.deepEqual(written(page, sources), {
    problems: [],
    text: '# Gom\n\n<!-- components -->\n\n[Button](docs/components/button.md)\n\n<!-- /components -->\n\n<!-- entries of="gom" -->\n\n| Entry |\n\n<!-- /entries -->\n',
  });
});

test("a list that is already written from its sources stays as it is", () => {
  const page =
    "<!-- components -->\n\n[Button](docs/components/button.md)\n\n<!-- /components -->\n";
  assert.equal(written(page, sources).text, page);
});

test("the entries of a package that the repository does not have are left as they were, and named", () => {
  const page = '<!-- entries of="none" -->\nkept\n<!-- /entries -->\n';
  assert.deepEqual(written(page, sources), {
    problems: ["no package is named none"],
    text: page,
  });
});

test("a page holds something of the sources when it has a region or a list, and nothing otherwise", () => {
  assert.equal(holdsSources('<Props of="ButtonProps">\n</Props>\n'), true);
  assert.equal(
    holdsSources("<!-- components -->\n<!-- /components -->\n"),
    true,
  );
  assert.equal(holdsSources("# Gom\n\n<!-- a note -->\n"), false);
});
