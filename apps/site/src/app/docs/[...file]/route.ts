import type { DocPage } from "@/docs/doc-page.ts";
import { PAGES } from "@/docs/docs.ts";
import { sourceOf } from "@/docs/doc-source.ts";

/** What Next.js hands the route: the file that the address names, a part for each folder. */
interface Asked {
  readonly params: Promise<{ readonly file: readonly string[] }>;
}

/** Written once for each page, when the site is built. */
export const dynamic = "force-static";

/** An address that names no page of the docs has no file: it is not found. */
export const dynamicParams = false;

/**
 * A file for each page of the docs that the site draws, at the path of
 * its file in `docs`: where `markdownOf` says the Markdown of a page is.
 */
function generateStaticParams(): { readonly file: string[] }[] {
  return PAGES.map((page: DocPage) => ({
    file: `${page.slug}.md`.split("/"),
  }));
}

/** The page of the docs that the address names, as the Markdown it is written in. */
async function GET(_request: unknown, asked: Asked): Promise<Response> {
  const { file } = await asked.params;
  const slug = file.join("/").replace(/\.md$/u, "");
  return new Response(sourceOf(slug), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}

export { GET, generateStaticParams };
