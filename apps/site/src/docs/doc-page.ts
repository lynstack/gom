import type { MDXContent } from "mdx/types";

/** A page of the docs: its file under `docs`, without `.md`, and what draws it. */
interface DocPage {
  readonly Content: MDXContent;
  readonly slug: string;
}

/** The pages under one heading of the site's navigation, in their order. */
interface DocGroup {
  readonly name: string;
  readonly pages: readonly DocPage[];
}

/**
 * A part of the site: the header names it, and the navigation beside a
 * page lists the groups of the part that the page is in, and no other.
 */
interface DocArea {
  /**
   * Whether it is for who changes the library, not for who uses it: the
   * header then names it apart, at its end, and the foot of the site
   * lists its pages.
   */
  readonly apart: boolean;
  /** Whether its navigation ends with the page of every case, which is no page of the docs. */
  readonly cases: boolean;
  readonly groups: readonly DocGroup[];
  readonly name: string;
  /** Whether its navigation starts with the overview of the components, which is no page of the docs. */
  readonly overview: boolean;
}

export type { DocArea, DocGroup, DocPage };
