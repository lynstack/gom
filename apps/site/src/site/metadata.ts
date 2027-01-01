import { CARD_SAYS, CARD_SIZE } from "@/site/pictures.tsx";
import {
  SITE_NAME,
  SITE_SAYS,
  SITE_URL,
  addressOf,
  urlOf,
} from "@/site/site.ts";
import type { Metadata } from "next";
import { VERIFICATION } from "@/site/verification.ts";

/** What a page says of itself to a search engine and to what shows a shared link. */
interface Said {
  /** What the page is about, in a sentence or two of plain words. */
  readonly description: string;
  /** The address of the page as Markdown, `/docs/start/introduction.md`, or nothing when it has none: a coding agent that reads the page finds it there. */
  readonly markdown?: string;
  /**
   * The address of the page, `/teal/docs/start/introduction`, in the
   * first theme: a page is drawn once for each theme, and the first is
   * the one a search engine lists.
   */
  readonly path: string;
  /** The title of the page, or nothing for the first page, whose title is the site's. */
  readonly title?: string;
}

/** The title of the site, where a page gives none. */
const SITE_TITLE = `${SITE_NAME}, the design system of the lynstack apps`;

/** The picture that a shared link shows: the same for every page. */
const CARD = {
  ...CARD_SIZE,
  alt: `${SITE_NAME}: ${CARD_SAYS}`,
  url: urlOf("/og.png"),
};

/**
 * What every document of the site says of itself: where the site is
 * read, its title and what frames the title of a page, its icon in a
 * tab, which is `icon.svg` beside the routes, its icon on the home
 * screen of a phone, and what proves to a search engine who owns it.
 */
const SITE_METADATA: Metadata = {
  applicationName: SITE_NAME,
  description: SITE_SAYS,
  icons: {
    apple: addressOf("/apple-touch-icon.png"),
    icon: { type: "image/svg+xml", url: addressOf("/icon.svg") },
  },
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  verification: VERIFICATION,
};

/**
 * What the page `said` says of itself: its title and description, the
 * one address that a search engine lists it at, and the card that a
 * shared link shows.
 */
function metadataOf(said: Said): Metadata {
  const title =
    said.title === undefined ? SITE_TITLE : `${said.title} · ${SITE_NAME}`;
  const shown = { description: said.description, images: [CARD], title };
  return {
    alternates: {
      canonical: urlOf(said.path),
      ...(said.markdown === undefined
        ? {}
        : { types: { "text/markdown": urlOf(said.markdown) } }),
    },
    description: said.description,
    openGraph: {
      ...shown,
      locale: "en_US",
      siteName: SITE_NAME,
      type: "website",
      url: urlOf(said.path),
    },
    twitter: { ...shown, card: "summary_large_image" },
    ...(said.title === undefined ? {} : { title: said.title }),
  };
}

/** What a page that the tests alone drive says: no search engine lists it, or follows it. */
const UNLISTED: Metadata = { robots: { follow: false, index: false } };

export { SITE_METADATA, UNLISTED, metadataOf };
