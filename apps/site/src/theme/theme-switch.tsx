"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { THEME_NAMES } from "@/theme/theme-names.ts";
import type { Theme } from "@/theme/theme-names.ts";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

/** How many parts of an address are before the page: what is before the first slash, and the theme. */
const BEFORE_PAGE = 2;

/** Calls `tell` when the heading that the address points at changes, until what it returns is called. */
function heard(tell: () => void): () => void {
  globalThis.addEventListener("hashchange", tell);
  return (): void => {
    globalThis.removeEventListener("hashchange", tell);
  };
}

/** The heading that the address points at, as `#props`, or nothing. */
function pointedAt(): string {
  return globalThis.location.hash;
}

/** The server knows no heading that an address points at: a browser does not send it. */
function nowhere(): string {
  return "";
}

/**
 * Links to the page a person is on in each theme, at the heading they
 * are at, with the current theme marked. A host imports one theme, so
 * each theme is an address of its own.
 */
function ThemeSwitch(props: { readonly current: Theme }): ReactNode {
  const rest = (usePathname() ?? "").split("/").slice(BEFORE_PAGE).join("/");
  const page = rest === "" ? "" : `/${rest}`;
  const heading = useSyncExternalStore(heard, pointedAt, nowhere);
  return (
    <nav
      aria-label="Theme"
      className="flex rounded-full border border-border bg-muted p-0.5"
    >
      {THEME_NAMES.map((theme: Theme) => (
        <Link
          aria-current={theme === props.current ? "page" : undefined}
          className="rounded-full px-2.5 py-1 text-[0.8125rem]/5 font-medium text-muted-foreground capitalize hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current]:bg-card aria-[current]:text-foreground aria-[current]:shadow-raised sm:px-3 pointer-coarse:py-2.5"
          href={`/${theme}${page}${heading}`}
          key={theme}
        >
          {theme}
        </Link>
      ))}
    </nav>
  );
}

export { ThemeSwitch };
