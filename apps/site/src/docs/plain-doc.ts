import { PAGES, pageOf } from "@/docs/docs.ts";
import type { PlainDocs, View } from "@scripts/docs/plain-pages.ts";
import { plainFileOf, plainPage } from "@scripts/docs/plain-pages.ts";
import type { DocPage } from "@/docs/doc-page.ts";
import { sourceOf } from "@/docs/doc-source.ts";
import { urlOf } from "@/site/site.ts";

/** The docs as the site serves them as Markdown: every page that it draws, both views of a component's. */
const DOCS: PlainDocs = {
  home: urlOf("/docs/"),
  sourceOf: (slug: string) =>
    pageOf(slug) === undefined ? undefined : sourceOf(slug),
  stands: () => true,
};

/** Both views that a page of a component has. */
const VIEWS: readonly View[] = ["guide", "spec"];

/** Each file that the site serves as Markdown, by its path from `/docs/`, with what it holds. */
function plainDocs(): ReadonlyMap<string, string> {
  return new Map(
    PAGES.flatMap((page: DocPage) =>
      VIEWS.flatMap((view: View) => {
        const text = plainPage(DOCS, page.slug, view);
        return text === undefined
          ? []
          : [[plainFileOf(page.slug, view), text] as const];
      }),
    ),
  );
}

export { plainDocs };
