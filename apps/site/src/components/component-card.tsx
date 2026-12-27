import { leadOf, titleOf } from "@/docs/doc-source.ts";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { addressOfPage } from "@/docs/docs.ts";
import { arrowRightIcon } from "@/chrome/icons.tsx";

/** What the card of a component takes. */
interface ComponentCardProps {
  /** The component's page under `docs`, without `.md`: `components/button`. */
  readonly slug: string;
  readonly theme: Theme;
  /** What the card shows of the component, over its name (`thumbnailOf`). */
  readonly thumbnail: ReactNode;
}

/** The first sentence of `text`, with its full stop: what a card has room for. */
function firstSentenceOf(text: string): string {
  return /^.*?[.!?](?=\s|$)/u.exec(text)?.[0] ?? text;
}

/**
 * The component as the card shows it: the real component, in the
 * page's theme, as a picture. It answers nothing and a screen reader
 * passes over it, since the whole card is one link to its page. One
 * taller than the card starts at the top, and fades out at the bottom.
 */
function pictureOf(thumbnail: ReactNode): ReactNode {
  return (
    <div className="h-44 border-b border-border bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px]">
      <div
        aria-hidden="true"
        className="flex h-full flex-wrap items-center-safe justify-center gap-3 overflow-hidden mask-b-from-80% px-6 py-5"
        inert
      >
        {thumbnail}
      </div>
    </div>
  );
}

/** The name of the component, which is the link of the whole card, beside an arrow that shows under the pointer. */
function nameOf(slug: string, theme: Theme): ReactNode {
  return (
    <h3 className="flex items-center justify-between gap-3 font-semibold">
      <Link
        className="outline-none after:absolute after:inset-0"
        href={addressOfPage(slug, theme)}
      >
        {titleOf(slug)}
      </Link>
      <span className="text-muted-foreground opacity-0 transition-opacity group-hover/card:opacity-100 group-has-focus-visible/card:opacity-100">
        {arrowRightIcon()}
      </span>
    </h3>
  );
}

/**
 * One component as a card: a picture of it, its name and what it is, in
 * a sentence. The whole card leads to the component's page.
 */
function ComponentCard(props: ComponentCardProps): ReactNode {
  const { slug } = props;
  return (
    <article className="group/card relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-input has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
      {pictureOf(props.thumbnail)}
      <div className="flex-1 p-5">
        {nameOf(slug, props.theme)}
        <p className="mt-1.5 line-clamp-2 text-sm/6 text-muted-foreground">
          {firstSentenceOf(leadOf(slug))}
        </p>
      </div>
    </article>
  );
}

export { ComponentCard };
export type { ComponentCardProps };
