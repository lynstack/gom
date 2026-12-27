import { llmsText } from "@/docs/llms.ts";

/** Written once, when the site is built. */
export const dynamic = "force-static";

/** The pages of the docs, for a coding agent to read: `llms.txt`. */
function GET(): Response {
  return new Response(llmsText(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

export { GET };
