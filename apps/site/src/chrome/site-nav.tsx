import {
  AREAS,
  addressOfCases,
  addressOfComponents,
  addressOfPage,
  addressesOf,
} from "@/docs/docs.ts";
import type { DocArea, DocGroup, DocPage } from "@/docs/doc-page.ts";
import { PACKAGE, REPOSITORY } from "@/site/site.ts";
import type { ReactElement, ReactNode } from "react";
import { NavLink } from "@/chrome/nav-link.tsx";
import { OnPages } from "@/chrome/on-pages.tsx";
import type { Theme } from "@/theme/themes.ts";
import { outIcon } from "@/chrome/icons.tsx";
import { titleOf } from "@/docs/doc-source.ts";

/** One entry of the navigation: a link to `href`, by its words. */
function entryOf(href: string, words: string): ReactElement {
  return (
    <li key={href}>
      <NavLink href={href}>{words}</NavLink>
    </li>
  );
}

/** The entry of one page of the docs, by its title. */
function linkTo(page: DocPage, theme: Theme): ReactElement {
  return entryOf(addressOfPage(page.slug, theme), titleOf(page.slug));
}

/** What the navigation lists under the heading `name`. */
function listUnder(name: string, entries: ReactNode): ReactElement {
  return (
    <li className="min-w-0" key={name}>
      <p className="text-sm font-semibold">{name}</p>
      <ul className="mt-3 border-s border-border">{entries}</ul>
    </li>
  );
}

/**
 * The overview of the components when the part `area` starts with it,
 * its groups, then the page of every case when the part lists it.
 */
function listOf(area: DocArea, theme: Theme): ReactNode {
  return (
    <>
      {area.overview
        ? listUnder(
            "Overview",
            entryOf(addressOfComponents(theme), "All components"),
          )
        : undefined}
      {area.groups.map((group: DocGroup) =>
        listUnder(
          group.name,
          group.pages.map((page: DocPage) => linkTo(page, theme)),
        ),
      )}
      {area.cases
        ? listUnder("Cases", entryOf(addressOfCases(theme), "Every case"))
        : undefined}
    </>
  );
}

/** A link of the navigation to where the project is read outside the site. */
function outside(href: string, words: string): ReactElement {
  return (
    <li key={href}>
      <a
        className="-ms-px flex items-center gap-1.5 border-s border-transparent py-1.5 ps-4 text-sm text-muted-foreground hover:border-input hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:py-3"
        href={href}
      >
        {words}
        {outIcon()}
      </a>
    </li>
  );
}

/** The part `area` in the navigation of the whole site: its name, over its groups. */
function partOf(area: DocArea, theme: Theme): ReactElement {
  return (
    <li key={area.name}>
      <p className="text-sm font-semibold text-primary">{area.name}</p>
      <ul className="mt-4 grid gap-6">{listOf(area, theme)}</ul>
    </li>
  );
}

/** Every part of the site, each under its name, then where the project is read outside it. */
function whole(theme: Theme): ReactNode {
  return (
    <>
      {AREAS.map((area: DocArea) => partOf(area, theme))}
      <li>
        <p className="text-sm font-semibold text-primary">Project</p>
        <ul className="mt-4 border-s border-border">
          {outside(REPOSITORY, "GitHub")}
          {outside(PACKAGE, "npm")}
        </ul>
      </li>
    </>
  );
}

/**
 * The navigation of the site, in the page's theme. Beside a page it
 * lists the part that the page is in; `whole`, as the sheet of a narrow
 * screen has it, where the header shows no part, it lists every part
 * under its name, then where the project is read outside the site.
 */
function SiteNav(props: {
  readonly label: string;
  readonly lists: "the-part" | "whole";
  readonly theme: Theme;
}): ReactNode {
  const { theme } = props;
  return (
    <nav aria-label={props.label}>
      <ul className="grid gap-8">
        {props.lists === "whole"
          ? whole(theme)
          : AREAS.map((area: DocArea) => (
              <OnPages addresses={addressesOf(area, theme)} key={area.name}>
                {listOf(area, theme)}
              </OnPages>
            ))}
      </ul>
    </nav>
  );
}

export { SiteNav };
