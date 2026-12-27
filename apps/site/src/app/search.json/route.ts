import { searchIndex } from "@/search/search-index.ts";

/** Written once, when the site is built. */
export const dynamic = "force-static";

/** What the search of the site finds: each page of the docs, with its headings. */
function GET(): Response {
  return Response.json(searchIndex());
}

export { GET };
