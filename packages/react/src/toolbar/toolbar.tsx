"use client";

import type { ReactNode, Ref } from "react";
import { useEffect, useImperativeHandle, useRef } from "react";
import type { ToolbarOverflow } from "@lynstack/gom-core/toolbar";
import { roveFocus } from "@lynstack/gom-core/roving-focus";
import { toolbarRecipe } from "@lynstack/gom-core/toolbar";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { NO_STOP } from "#src/shared/no-stop.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a Toolbar: its accessible name, its tools, and how it handles tools that do not fit. */
interface ToolbarProps extends DataAttributes {
  /**
   * The accessible name, which is not visible. It says what the tools
   * act on: "Formatting", "Recording".
   */
  readonly label: string;
  /**
   * The tools: each a `Button`, an `IconButton`, a `ToggleButton`, a
   * `SplitButton`, the trigger of a `Menu` or a link, with a
   * `ToolbarSeparator` between two groups of them. Use at least three:
   * fewer do not need a toolbar.
   */
  readonly children: ReactNode;
  /**
   * How the toolbar handles tools that do not fit its width: `wrap`
   * continues on a second line, and `scroll` keeps one line that scrolls
   * horizontally, for a bar with room for only one line.
   *
   * @default "wrap"
   */
  readonly overflow?: ToolbarOverflow | undefined;
  /** Classes for layout only: margin, width, placement in a row. */
  readonly className?: string | undefined;
  /** The `id` of the toolbar element. Without it, the element has none. */
  readonly id?: string | undefined;
  /**
   * A ref to the toolbar element, the `<div>` with the role `toolbar`,
   * to measure it or to scroll it into view. Focus goes to a tool, never
   * to this element.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * A row of tools that is one Tab stop (a roving tabindex): the arrow
 * keys move focus from one tool to the next and wrap at the ends, Home
 * and End move to the first and the last, and Tab returns to the tool
 * that had focus last. A disabled tool is skipped, and when the focused
 * tool becomes disabled, focus moves to the nearest tool that can
 * receive it. The toolbar is only the row, with no background and no
 * border: its container supplies those.
 */
function Toolbar(props: ToolbarProps): ReactNode {
  const row = useRef<HTMLDivElement>(null);
  const classNames = toolbarRecipe({
    classNames: { root: props.className },
    overflow: props.overflow,
  });

  // Which tool Tab stops at is kept on the page, where the focus is.
  useEffect(
    () => (row.current === null ? undefined : roveFocus(row.current)),
    [],
  );
  // The row keeps a ref of its own, and hands the app's the same element.
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    props.ref,
    () => row.current,
    [],
  );

  return (
    <div
      {...dataAttributesOf(props)}
      aria-label={props.label}
      className={classNames.root}
      data-part="root"
      id={props.id}
      ref={row}
      role="toolbar"
      // Firefox stops Tab at what scrolls, before what it holds: the row
      // is no stop of its own.
      tabIndex={props.overflow === "scroll" ? NO_STOP : undefined}
    >
      {props.children}
    </div>
  );
}

export { Toolbar };
export type { ToolbarProps };
