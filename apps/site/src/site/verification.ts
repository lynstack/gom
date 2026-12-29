import type { Metadata } from "next";

/**
 * The code that a search engine gives to prove who owns the site, from
 * the environment of the build. A variable that the host of the build
 * does not have can reach it as an empty string, which is no code.
 */
function codeOf(given: string | undefined): string | undefined {
  const code = given?.trim() ?? "";
  return code === "" ? undefined : code;
}

const bing = codeOf(process.env.BING_SITE_VERIFICATION);

/**
 * What proves to each search engine who owns the site, a `<meta>` for
 * each code that the build was given: Google Search Console, Bing
 * Webmaster Tools and Yandex Webmaster. Each is public, as the page
 * that carries it is.
 */
const VERIFICATION: Metadata["verification"] = {
  google: codeOf(process.env.GOOGLE_SITE_VERIFICATION),
  yandex: codeOf(process.env.YANDEX_SITE_VERIFICATION),
  ...(bing === undefined ? {} : { other: { "msvalidate.01": bing } }),
};

export { VERIFICATION };
