import type { NextConfig } from "next";
import createMdx from "@next/mdx";
import path from "node:path";

/**
 * How the site is built for a static host: `SITE_OUTPUT=export` writes
 * every page as a file, into `out`, and `NEXT_PUBLIC_BASE_PATH` names
 * the folder that the host serves it from, `/gom` on GitHub Pages
 * (`.github/workflows/pages.yml`). With neither, the build is the one
 * that `next start` serves, at the root, which the browser tests drive.
 * Either build replaces the other in `.next`: build again before the
 * browser tests after a build for a static host.
 */
const exported = process.env["SITE_OUTPUT"] === "export";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  // The page of an address that leads nowhere is a document of its own
  // (`global-not-found.tsx`): each theme has its own document, so no one
  // layout could hold it.
  experimental: { globalNotFound: true },
  turbopack: {
    // The cases and the docs are in the repository, beside this app.
    root: path.join(import.meta.dirname, "../.."),
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
  ...(basePath === "" ? {} : { basePath }),
  ...(exported ? { output: "export" as const } : {}),
};

// A page of `docs` is Markdown that may hold a component of the site,
// and has the tables of GitHub's Markdown. Its file ends in `.md`, which
// GitHub draws, so it is told to be read as MDX.
const withMdx = createMdx({
  extension: /\.md$/u,
  options: { format: "mdx", remarkPlugins: ["remark-gfm"] },
});

export default withMdx(config);
