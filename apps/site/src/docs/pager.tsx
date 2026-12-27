import { arrowLeftIcon, arrowRightIcon } from "@/chrome/icons.tsx";
import type { DocPage } from "@/docs/doc-page.ts";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { pagesBeside } from "@/docs/docs.ts";
import { titleOf } from "@/docs/doc-source.ts";

const CARD =
  "group flex min-w-0 flex-1 flex-col gap-1 rounded-xl border border-border px-4 py-3 text-sm hover:border-input hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A link to the page before, under the word that says so. */
function before(page: DocPage | undefined, theme: Theme): ReactNode {
  return page === undefined ? (
    <span className="flex-1" />
  ) : (
    <Link className={CARD} href={`/${theme}/docs/${page.slug}`}>
      <span className="flex items-center gap-1.5 text-muted-foreground">
        {arrowLeftIcon()}
        Previous
      </span>
      <span className="truncate font-medium">{titleOf(page.slug)}</span>
    </Link>
  );
}

/** A link to the page after, under the word that says so, at the end of the row. */
function after(page: DocPage | undefined, theme: Theme): ReactNode {
  return page === undefined ? (
    <span className="flex-1" />
  ) : (
    <Link className={`${CARD} items-end`} href={`/${theme}/docs/${page.slug}`}>
      <span className="flex items-center gap-1.5 text-muted-foreground">
        Next
        {arrowRightIcon()}
      </span>
      <span className="truncate font-medium">{titleOf(page.slug)}</span>
    </Link>
  );
}

/**
 * The pages before and after the page `slug`, in the order of the
 * navigation beside it: the first and the last page of a part of the site
 * lead to no other part.
 */
function Pager(props: {
  readonly slug: string;
  readonly theme: Theme;
}): ReactNode {
  const pages = pagesBeside(props.slug);
  const at = pages.findIndex((page: DocPage) => page.slug === props.slug);
  return (
    <nav
      aria-label="The page before, and the page after"
      className="mt-16 flex gap-4 border-t border-border pt-8"
    >
      {before(pages[at - 1], props.theme)}
      {after(pages[at + 1], props.theme)}
    </nav>
  );
}

export { Pager };
