import { CopyPage } from "@/docs/copy-page.tsx";
import type { DocPage } from "@/docs/doc-page.ts";
import { Pager } from "@/docs/pager.tsx";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { Toc } from "@/docs/toc.tsx";
import { groupNameOf } from "@/docs/docs.ts";
import { headingsOf } from "@/docs/doc-source.ts";
import { proseOf } from "@/docs/prose.tsx";

/** What stands over the page: the heading of the navigation that it is under, and the button that copies it. */
function headOf(slug: string): ReactNode {
  return (
    <div className="flex min-h-7 flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <p className="text-sm font-semibold text-primary">{groupNameOf(slug)}</p>
      <CopyPage slug={slug} />
    </div>
  );
}

/** The page itself. What it says first, under its title, is set larger and quieter than the rest. */
function articleOf(page: DocPage, theme: Theme): ReactNode {
  const { Content } = page;
  return (
    <article className="mt-3 [&>h1+p]:mt-4 [&>h1+p]:text-lg/8 [&>h1+p]:text-muted-foreground">
      <Content components={proseOf(page.slug, theme)} />
    </article>
  );
}

/**
 * One page of the docs in `theme`, in the site's type: under what it is
 * filed as and the button that copies it, over the pages before and
 * after, with the list of its sections beside it, or above it where the
 * screen has no room beside.
 */
function DocView(props: {
  readonly page: DocPage;
  readonly theme: Theme;
}): ReactNode {
  const { page, theme } = props;
  const headings = headingsOf(page.slug);
  return (
    <div className="flex gap-10 xl:gap-14">
      <main className="max-w-3xl min-w-0 flex-1">
        <Toc headings={headings} stands="above" />
        {headOf(page.slug)}
        {articleOf(page, theme)}
        <Pager slug={page.slug} theme={theme} />
      </main>
      <Toc headings={headings} stands="beside" />
    </div>
  );
}

export { DocView };
