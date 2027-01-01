import {
  PAGES,
  addressOfCases,
  addressOfComponents,
  addressOfPage,
} from "@/docs/docs.ts";
import type { DocPage } from "@/docs/doc-page.ts";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import type { MetadataRoute } from "next";
import { urlOf } from "@/site/site.ts";

/** Written once, when the site is built. */
export const dynamic = "force-static";

/**
 * The pages that a search engine lists, each at its one address: the
 * first page, the overview of the components, then each page of the
 * docs and the page that leads to every case, in the first theme. The
 * pages of the cases are left out: they are for the tests.
 */
function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    addressOfComponents(FIRST_THEME),
    ...PAGES.map((page: DocPage) => addressOfPage(page.slug, FIRST_THEME)),
    addressOfCases(FIRST_THEME),
  ].map((path: string) => ({ url: urlOf(path) }));
}

export default sitemap;
