import assert from "node:assert/strict";
import { test } from "node:test";

import type { PlainDocs, View } from "./plain-pages.ts";
import { plainPage } from "./plain-pages.ts";

const PAGES: Readonly<Record<string, string>> = {
  architecture: "# Architecture\n\n## Parts\n",
  "components/button": `# Button

A button acts.

<Views>

<Guide>

<Example name="button/one">

\`\`\`tsx
<Example name="kept">


| a    |
[kept](dialog.md)
\`\`\`

</Example>

## Colors

| Prop    | Type     |
| ------- | :------: |
| \`size\`  | \`string\` |

See \`[code](dialog.md)\`, [its colors](#colors), [the spec's](#colors-1),
[Dialog](dialog.md#colors-1), [Forms](../guides/forms.md),
[Parts](../architecture.md#parts) and [Ark](https://ark-ui.com#x).

</Guide>

<Spec>

## Spec

### Colors

Back to [the guide](#colors), and on [here](#spec).

</Spec>

</Views>
`,
  "components/dialog":
    "# Dialog\n\n<Guide>\n\n## Colors\n\n</Guide>\n\n<Spec>\n\n## Colors\n\n</Spec>\n",
  "guides/forms": "# Forms\n\nA form.\n",
};

/** The docs of these pages, where `stands` says which stand beside each other. */
function docsWhere(stands: (slug: string, view: View) => boolean): PlainDocs {
  return {
    home: "https://gom.test/docs/",
    sourceOf: (slug: string) => PAGES[slug],
    stands,
  };
}

const everywhere = docsWhere(() => true);

test("a guide has no tag of the site, no spec and no padded table, its code as it was, and ends with where its spec is", () => {
  assert.equal(
    plainPage(everywhere, "components/button"),
    `# Button

A button acts.

\`\`\`tsx
<Example name="kept">


| a    |
[kept](dialog.md)
\`\`\`

## Colors

| Prop | Type |
| --- | :---: |
| \`size\` | \`string\` |

See \`[code](dialog.md)\`, [its colors](#colors), [the spec's](button.spec.md#colors),
[Dialog](dialog.spec.md#colors), [Forms](../guides/forms.md),
[Parts](../architecture.md#parts) and [Ark](https://ark-ui.com#x).

For who changes the component, its structure and its measurements: [its spec](button.spec.md#spec).
`,
  );
});

test("a spec starts with the title of its page, and links back to the guide", () => {
  assert.equal(
    plainPage(everywhere, "components/button", "spec"),
    `# Button

## Spec

### Colors

Back to [the guide](button.md#colors), and on [here](#spec).
`,
  );
});

test("a page that does not stand beside the others is linked where the public reads it", () => {
  const page = plainPage(
    docsWhere(
      (slug: string, view: View) => view === "guide" && slug.includes("/"),
    ),
    "components/button",
  );
  assert.match(page ?? "", /\[Forms\]\(\.\.\/guides\/forms\.md\)/u);
  assert.match(
    page ?? "",
    /\[Parts\]\(https:\/\/gom\.test\/docs\/architecture\.md#parts\)/u,
  );
  assert.match(
    page ?? "",
    /\[its spec\]\(https:\/\/gom\.test\/docs\/components\/button\.spec\.md#spec\)/u,
  );
});

test("a page that is no component's is its guide alone, and one that is gone is nothing", () => {
  assert.equal(plainPage(everywhere, "guides/forms"), "# Forms\n\nA form.\n");
  assert.equal(plainPage(everywhere, "guides/forms", "spec"), undefined);
  assert.equal(plainPage(everywhere, "guides/gone"), undefined);
});
