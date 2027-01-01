import { HeaderEnd } from "@/chrome/header-end.tsx";
import Link from "next/link";
import { Logo } from "@/chrome/logo.tsx";
import { MobileNav } from "@/chrome/mobile-nav.tsx";
import type { ReactNode } from "react";
import { SiteNav } from "@/chrome/site-nav.tsx";
import { SiteParts } from "@/chrome/site-parts.tsx";
import { SkipLink } from "@/chrome/skip-link.tsx";
import type { Theme } from "@/theme/themes.ts";
import { ThemeSwitch } from "@/theme/theme-switch.tsx";

/**
 * The navigation as a narrow screen has it: behind a button, in a sheet.
 * On a phone it also holds the switch of theme, unless the page is
 * `lost`.
 */
function sheetOf(theme: Theme, lost: boolean): ReactNode {
  return (
    <MobileNav>
      {lost ? undefined : (
        <div className="mb-4 flex sm:hidden">
          <ThemeSwitch current={theme} />
        </div>
      )}
      <SiteNav label="Pages, in a sheet" lists="whole" theme={theme} />
    </MobileNav>
  );
}

/** The name of the site, which leads to its first page. */
function nameOf(theme: Theme): ReactNode {
  return (
    <Link
      className="flex items-center gap-2 rounded-md text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={`/${theme}`}
    >
      <Logo />
      <span className="max-[22.5rem]:sr-only">Gốm</span>
    </Link>
  );
}

/**
 * The top of every page of the site: a link past it, its name, its
 * parts, the search, what it says of the project, and the switches of
 * theme and scheme. On the page of an address that leads nowhere, which
 * is `lost`, it has no switch of theme: there is no page to show in
 * another.
 */
function SiteHeader(props: {
  readonly lost?: boolean;
  readonly theme: Theme;
}): ReactNode {
  const { theme } = props;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <SkipLink />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-6 sm:px-6">
        {sheetOf(theme, props.lost === true)}
        {nameOf(theme)}
        <SiteParts theme={theme} />
        <HeaderEnd lost={props.lost === true} theme={theme} />
      </div>
    </header>
  );
}

export { SiteHeader };
