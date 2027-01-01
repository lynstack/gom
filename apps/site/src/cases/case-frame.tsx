import type { CaseAddress } from "@/cases/cases-on-disk.ts";
import { Drawn } from "@/cases/drawn.tsx";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";

/**
 * The components that need the width of a page, and hold hundreds of
 * elements in each case: in a frame, a third of a page wide, a table is
 * a list, and with all of their cases the page is twice as heavy. The
 * page of every case names each of their cases, and a browser test reads
 * each on the page that draws it alone.
 */
const NEED_A_PAGE: ReadonlySet<string> = new Set([
  "data-table",
  "virtual-data-table",
]);

/** What the frame of a case shows: the case, or where it is drawn. */
function shownIn(one: CaseAddress): ReactNode {
  const { component, name } = one;
  return NEED_A_PAGE.has(component) ? (
    <p
      className="text-sm/6 text-muted-foreground"
      data-alone={`${component}/${name}`}
    >
      Drawn on a page of its own, for its width.
    </p>
  ) : (
    <Drawn component={component} name={name} />
  );
}

/** One case in a frame, over the link to the page that draws it alone. */
function CaseFrame(props: {
  readonly shown: CaseAddress;
  readonly theme: Theme;
}): ReactNode {
  const { component, name } = props.shown;
  return (
    <figure className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex min-h-12 flex-wrap items-center gap-3">
        {shownIn(props.shown)}
      </div>
      <figcaption className="mt-auto text-xs text-muted-foreground">
        <Link
          className="underline underline-offset-2"
          href={`/${props.theme}/cases/${component}/${name}`}
        >
          {component}/{name}
        </Link>
      </figcaption>
    </figure>
  );
}

export { CaseFrame };
