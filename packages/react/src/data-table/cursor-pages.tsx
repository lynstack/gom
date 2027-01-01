"use client";

import { IconButton } from "#src/icon-button/icon-button.tsx";
import { PaginationIcon } from "#src/pagination/pagination-icons.tsx";
import type { ReactNode } from "react";

/** A page beside this one. */
interface CursorPage {
  readonly label: string;
  /** Goes there. Left out where there is no such page, or where its cursor is not here yet. */
  readonly onPress: (() => void) | undefined;
}

/** What a CursorPages takes: the page that is shown, and those beside it. */
interface CursorPagesProps {
  readonly className: string;
  /** Its accessible name. */
  readonly label: string;
  readonly next: CursorPage;
  /** The page that is shown, in words. */
  readonly page: string;
  readonly previous: CursorPage;
}

/** The arrow to a page: one that leads nowhere keeps the focus, and does nothing. */
function arrowOf(page: CursorPage, shape: "next" | "previous"): ReactNode {
  return (
    <IconButton
      busy={page.onPress === undefined}
      label={page.label}
      onClick={() => {
        page.onPress?.();
      }}
      size="sm"
    >
      <span className="grid place-items-center *:size-4">
        <PaginationIcon shape={shape} />
      </span>
    </IconButton>
  );
}

/** The pages of a server that knows only the one before and the one after. */
function CursorPages(props: CursorPagesProps): ReactNode {
  return (
    <nav
      aria-label={props.label}
      className={props.className}
      data-part="cursor-pages"
    >
      {arrowOf(props.previous, "previous")}
      <span>{props.page}</span>
      {arrowOf(props.next, "next")}
    </nav>
  );
}

export { CursorPages };
