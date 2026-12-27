import {
  AREAS,
  addressOfCases,
  addressOfComponents,
  addressOfPage,
  pagesOf,
} from "@/docs/docs.ts";
import type { DocArea, DocPage } from "@/docs/doc-page.ts";
import { PACKAGE, REPOSITORY, addressOf } from "@/site/site.ts";
import type { ReactElement, ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/chrome/logo.tsx";
import type { Theme } from "@/theme/themes.ts";
import { libraryVersion } from "@/site/version.ts";
import { titleOf } from "@/docs/doc-source.ts";

const LINK =
  "rounded-sm py-1 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:py-2.5";

/** Where a link of the foot leads, and its words. */
interface Way {
  readonly href: string;
  /** Whether it leads to a page of the site, which Next.js goes to without loading a document. */
  readonly page: boolean;
  readonly words: string;
}

/** The link of one way: to a page of the site, or out of its pages. */
function linkOf(way: Way): ReactElement {
  return way.page ? (
    <Link className={LINK} href={way.href}>
      {way.words}
    </Link>
  ) : (
    <a className={LINK} href={way.href}>
      {way.words}
    </a>
  );
}

/** The ways under one heading of the foot. */
function columnOf(name: string, ways: readonly Way[]): ReactElement {
  return (
    <div key={name}>
      <p className="font-semibold text-foreground">{name}</p>
      <ul className="mt-3 grid justify-items-start gap-1">
        {ways.map((way: Way) => (
          <li key={way.href}>{linkOf(way)}</li>
        ))}
      </ul>
    </div>
  );
}

/** The way to the page of the docs `slug`, by its title or by `words`. */
function wayTo(slug: string, theme: Theme, words = titleOf(slug)): Way {
  return { href: addressOfPage(slug, theme), page: true, words };
}

/** What a reader comes for: where to start, and the two other parts of the docs. */
function readerWays(theme: Theme): readonly Way[] {
  return [
    wayTo("start/introduction", theme),
    wayTo("start/installation", theme),
    wayTo("foundations/design-principles", theme, "Design language"),
    { href: addressOfComponents(theme), page: true, words: "Components" },
  ];
}

/** The pages of the part `area`, then the page of every case when the part lists it. */
function waysOf(area: DocArea, theme: Theme): readonly Way[] {
  return [
    ...pagesOf(area).map((page: DocPage) => wayTo(page.slug, theme)),
    ...(area.cases
      ? [{ href: addressOfCases(theme), page: true, words: "Every case" }]
      : []),
  ];
}

/**
 * Where the project is read outside the pages of the site: the
 * repository, the package, and the list of the pages that a coding
 * agent reads, which no theme draws.
 */
function projectWays(): readonly Way[] {
  return [
    { href: REPOSITORY, page: false, words: "GitHub" },
    { href: PACKAGE, page: false, words: "npm" },
    { href: addressOf("/llms.txt"), page: false, words: "llms.txt" },
  ];
}

/** Where the site leads from its foot: what a reader comes for, each part that the header names apart, and the project. */
function waysIn(theme: Theme): ReactNode {
  return (
    <nav
      aria-label="Foot"
      className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3"
    >
      {columnOf("Docs", readerWays(theme))}
      {AREAS.filter((area: DocArea) => area.apart).map((area: DocArea) =>
        columnOf(area.name, waysOf(area, theme)),
      )}
      {columnOf("Project", projectWays())}
    </nav>
  );
}

/** What Gốm is, under its mark and its name, over the version that the site draws. */
function nameOf(): ReactNode {
  return (
    <div>
      <p className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
        <Logo />
        Gốm
      </p>
      <p className="mt-4 max-w-xs leading-6">
        The design system of the lynstack apps: tokens, themes, recipes and
        accessible components.
      </p>
      <p className="mt-4 font-mono text-xs">
        v{libraryVersion()} · MIT licensed
      </p>
    </div>
  );
}

/** The foot of every page of the site: what Gốm is, where the site leads, and the version it draws. */
function SiteFooter(props: { readonly theme: Theme }): ReactNode {
  return (
    <footer className="border-t border-border text-sm text-muted-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        {nameOf()}
        {waysIn(props.theme)}
      </div>
    </footer>
  );
}

export { SiteFooter };
