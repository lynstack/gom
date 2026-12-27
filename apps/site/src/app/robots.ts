import type { MetadataRoute } from "next";
import { urlOf } from "@/site/site.ts";

/** Written once, when the site is built. */
export const dynamic = "force-static";

/** What the site asks of a search engine: to read every page, and where the list of them is. */
function robots(): MetadataRoute.Robots {
  return {
    rules: { allow: "/", userAgent: "*" },
    sitemap: urlOf("/sitemap.xml"),
  };
}

export default robots;
