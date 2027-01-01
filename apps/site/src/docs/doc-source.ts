import type { Anatomy } from "@scripts/docs/components.ts";
import type { Heading } from "@scripts/docs/markdown.ts";
import type { ListedIcon } from "@scripts/docs/lists.ts";
import { anatomyIn } from "@scripts/docs/components.ts";
import { headingsIn } from "@scripts/docs/markdown.ts";
import { iconsIn } from "@scripts/docs/lists.ts";
import { leadIn } from "@scripts/docs/excerpts.ts";
import path from "node:path";
import { readFileSync } from "node:fs";

/** The folder of the docs, from where the site is built. */
const DOCS = path.join(process.cwd(), "../../docs");

/** The Markdown of the page `slug`, as its file holds it. */
function sourceOf(slug: string): string {
  return readFileSync(path.join(DOCS, `${slug}.md`), "utf8");
}

/** The headings of the page `slug`, in their order, each with the anchor GitHub gives it. */
function headingsOf(slug: string): readonly Heading[] {
  return headingsIn(sourceOf(slug));
}

/** The title of the page `slug`: its first heading, or its file when it has none. */
function titleOf(slug: string): string {
  return headingsOf(slug).find((one: Heading) => one.depth === 1)?.text ?? slug;
}

/** What the page `slug` says first, as plain words on one line. */
function leadOf(slug: string): string {
  return leadIn(sourceOf(slug));
}

/** The first example of the page `slug`, `button/variants`, or nothing when it has none. */
function firstExampleOf(slug: string): string | undefined {
  return /<Example name="(?<name>[^"]+)">/u.exec(sourceOf(slug))?.groups?.[
    "name"
  ];
}

/** The anatomy that the page `slug` writes of its component, or nothing when it has none. */
function anatomyOf(slug: string): Anatomy | undefined {
  return anatomyIn(sourceOf(slug));
}

/** The icons that the page `slug` lists in its table, in their order. */
function iconsOf(slug: string): readonly ListedIcon[] {
  return iconsIn(sourceOf(slug));
}

export {
  anatomyOf,
  firstExampleOf,
  headingsOf,
  iconsOf,
  leadOf,
  sourceOf,
  titleOf,
};
