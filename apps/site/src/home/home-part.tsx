import Link from "next/link";
import type { ReactNode } from "react";
import { arrowRightIcon } from "@/chrome/icons.tsx";

/** What a part of the first page says of itself, over what it holds. */
interface HomePartProps {
  readonly children: ReactNode;
  readonly heading: string;
  /** Where the part leads for more, at the end of its head: its address, and its words. */
  readonly more?: { readonly href: string; readonly words: string };
  /** What it is, in a sentence, under its heading. */
  readonly says: string;
}

/** The link at the end of a part's head, when the part leads somewhere for more. */
function moreOf(more: HomePartProps["more"]): ReactNode {
  return more === undefined ? undefined : (
    <Link
      className="inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:py-2.5"
      href={more.href}
    >
      {more.words}
      {arrowRightIcon()}
    </Link>
  );
}

/** The head of a part: its heading, over what it is in a sentence. */
function headOf(props: HomePartProps): ReactNode {
  return (
    <div>
      <h2 className="text-3xl/10 font-semibold tracking-tight text-balance">
        {props.heading}
      </h2>
      <p className="mt-3 max-w-2xl text-lg/8 text-muted-foreground">
        {props.says}
      </p>
    </div>
  );
}

/** A part of the first page under its heading, as wide as the page, with a line over it. */
function HomePart(props: HomePartProps): ReactNode {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          {headOf(props)}
          {moreOf(props.more)}
        </div>
        {props.children}
      </div>
    </section>
  );
}

export { HomePart };
export type { HomePartProps };
