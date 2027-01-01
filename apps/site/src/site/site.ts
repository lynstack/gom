/** The name of the library, and of its site. */
const SITE_NAME = "Gốm";

/** What Gốm is, in a sentence: what a search engine and a shared link show of the site. */
const SITE_SAYS =
  "Tokens, themes, recipes and accessible React components, on Ark UI and Tailwind CSS, that look and behave as one family in every app.";

/** Where the public reads the site, with no slash at its end. */
const SITE_URL = "https://lynstack.github.io/gom";

/** Where the repository is read. */
const REPOSITORY = "https://github.com/lynstack/gom";

/** Where the package of the components is read, on the registry. */
const PACKAGE = "https://www.npmjs.com/package/@lynstack/gom-react";

/**
 * What every address of the site starts with where it is served from a
 * folder, `/gom` on GitHub Pages, and nothing where it is served from
 * the root. Next.js writes it before the address of a `Link`, and of
 * nothing else.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The address `path` of the site, `/teal/cases`, as the browser asks for
 * it: for what Next.js does not write the folder of the site before, the
 * address of a frame or of a file that a script fetches.
 */
function addressOf(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Where the public reads the address `path` of the site, `/teal/cases`: the whole URL. */
function urlOf(path: string): string {
  return `${SITE_URL}${path}`;
}

export {
  PACKAGE,
  REPOSITORY,
  SITE_NAME,
  SITE_SAYS,
  SITE_URL,
  addressOf,
  urlOf,
};
