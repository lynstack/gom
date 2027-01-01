import { PAGES, groupNameOf } from "@/docs/docs.ts";
import { headingsOf, leadOf, titleOf } from "@/docs/doc-source.ts";
import type { DocPage } from "@/docs/doc-page.ts";
import type { Heading } from "@scripts/docs/markdown.ts";
import type { SearchEntry } from "@/search/search-entry.ts";
import { plainOf } from "@scripts/docs/excerpts.ts";

/** The depth of a section of a page, and of a part of one: the headings that the search finds. */
const SECTION = 2;
const PART = 3;

/**
 * What the search finds: every page of the docs, in the order of the
 * navigation, each with what it says first, its sections and their
 * parts. It is written
 * once, when the site is built, and a browser fetches it when a person
 * first opens the search.
 */
function searchIndex(): readonly SearchEntry[] {
  return PAGES.map((page: DocPage) => ({
    group: groupNameOf(page.slug),
    lead: leadOf(page.slug),
    sections: headingsOf(page.slug)
      .filter((one: Heading) => one.depth === SECTION || one.depth === PART)
      .map((one: Heading) => ({ anchor: one.anchor, text: plainOf(one.text) })),
    slug: page.slug,
    title: titleOf(page.slug),
  }));
}

export { searchIndex };
