"use client";

import type { ReactElement, ReactNode, Ref } from "react";
import { THEME_NAMES, labelOf, lookOf } from "@/theme/theme-names.ts";
import Link from "next/link";
import type { Theme } from "@/theme/theme-names.ts";
import { checkIcon } from "@/chrome/icons.tsx";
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

/** A small page in the colors of `theme`, with a mark on the one that holds. */
function previewOf(theme: Theme): ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`${lookOf(theme)} flex h-11 items-center justify-between rounded-lg border border-border bg-background px-2.5 text-foreground`}
    >
      <span className="text-sm font-semibold">Aa</span>
      <span className="flex size-5 items-center justify-center rounded-full border border-transparent bg-primary text-background">
        <span className="hidden group-aria-[current]:block">{checkIcon()}</span>
      </span>
    </span>
  );
}

/**
 * Links to the page a person is on in each theme, at the heading they
 * are at, each with a picture of its colors, and the current one marked.
 * A host imports one theme, so each theme is an address of its own. They
 * stand three in a row, and a theme more is one more in the grid.
 */
function ThemeLinks(props: {
  readonly current: Theme;
  readonly currentRef: Ref<HTMLAnchorElement>;
  /** Called when the page of another theme is on its way in this tab. */
  readonly onChange: () => void;
}): ReactNode {
  const { current } = props;
  const rest = (usePathname() ?? "").split("/").slice(BEFORE_PAGE).join("/");
  const page = rest === "" ? "" : `/${rest}`;
  const heading = useSyncExternalStore(heard, pointedAt, nowhere);
  return (
    <nav aria-label="Theme" className="-mx-1.5 grid grid-cols-3 gap-1">
      {THEME_NAMES.map((theme: Theme) => (
        <Link
          aria-current={theme === current ? "page" : undefined}
          className="group grid gap-1.5 rounded-xl p-1.5 text-center text-xs/4 text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:font-semibold aria-[current]:text-foreground"
          href={`/${theme}${page}${heading}`}
          key={theme}
          onNavigate={() => {
            if (theme !== current) {
              props.onChange();
            }
          }}
          ref={theme === current ? props.currentRef : undefined}
          scroll={false}
        >
          {previewOf(theme)}
          <span className="truncate">{labelOf(theme)}</span>
        </Link>
      ))}
    </nav>
  );
}

export { ThemeLinks };
