"use client";

import type { ReactElement, ReactNode } from "react";
import { use } from "react";

import { InSubmenu, OfSidebar } from "./sidebar-context.ts";
import { TooltipBox } from "#src/shared/tooltip-box.tsx";

/** What stands between the name of a row and its number, in its tooltip. */
const APART = " · ";

/**
 * What a row says describes it: nothing. A tooltip makes its control say
 * that the tooltip's words do, and here they are the row's own, which a
 * screen reader would then read twice.
 */
const NOT_DESCRIBED = { "aria-describedby": "" } as const;

/** What a RowTooltip takes: the row, its name, and its number. */
interface RowTooltipProps {
  /** The row, one element, which takes the focus and is `NOT_DESCRIBED`. */
  readonly children: Readonly<ReactElement>;
  readonly count?: ReactNode | undefined;
  /** Whether the row shows its name by other means for now. */
  readonly disabled?: boolean | undefined;
  /** The `id` that the row has already. */
  readonly id?: string | undefined;
  readonly name: string;
}

/** The words of the tooltip: the name of the row, and its number where it has one. */
function wordsOf(props: RowTooltipProps): ReactNode {
  const { count, name } = props;
  return count === undefined ? (
    name
  ) : (
    <>
      {name}
      {APART}
      {count}
    </>
  );
}

/**
 * The name of a row, beside it, once the sidebar shows its icon alone.
 * The row is the same element either way, so the button that collapses
 * the sidebar keeps the focus.
 */
function RowTooltip(props: RowTooltipProps): ReactNode {
  const { collapsed } = use(OfSidebar);
  const nested = use(InSubmenu);
  const { disabled = false } = props;
  return (
    <TooltipBox
      content={wordsOf(props)}
      disabled={!collapsed || nested || disabled}
      named
      side="end"
      trigger={props.id}
    >
      {props.children}
    </TooltipBox>
  );
}

export { NOT_DESCRIBED, RowTooltip };
export type { RowTooltipProps };
