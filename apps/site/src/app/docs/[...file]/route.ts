import { plainDocs } from "@/docs/plain-doc.ts";

/** What Next.js hands the route: the file that the address names, a part for each folder. */
interface Asked {
  readonly params: Promise<{ readonly file: readonly string[] }>;
}

/** Written once for each page, when the site is built. */
export const dynamic = "force-static";

/** An address that names no page of the docs has no file: it is not found. */
export const dynamicParams = false;

/** Every file that the route serves, written once. */
const FILES = plainDocs();

/**
 * A file for each page of the docs that the site draws, at the path of
 * its file in `docs`, where `markdownOf` says the Markdown of a page is,
 * and one beside it for the spec of a component.
 */
function generateStaticParams(): { readonly file: string[] }[] {
  return [...FILES.keys()].map((file: string) => ({ file: file.split("/") }));
}

/** The page of the docs that the address names, as plain Markdown. */
async function GET(_request: unknown, asked: Asked): Promise<Response> {
  const { file } = await asked.params;
  return new Response(FILES.get(file.join("/")), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}

export { GET, generateStaticParams };
