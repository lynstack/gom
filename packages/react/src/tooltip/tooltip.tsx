"use client";

import type { ReactElement, ReactNode, Ref } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { TooltipBox } from "#src/shared/tooltip-box.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/**
 * The props of a Tooltip: its text, the trigger it describes, and the
 * side of the trigger it appears on. Its `ref`, its `id` and its
 * `data-*` attributes go to the tooltip's content element, not to the
 * trigger.
 */
interface TooltipProps extends DataAttributes {
  /**
   * The text: a line or two that describes the trigger. No link and no
   * button: nothing inside a tooltip can receive focus or a click.
   */
  readonly content: ReactNode;
  /**
   * The trigger: the one focusable element the tooltip describes, such
   * as a `Button` or a link. While the tooltip is open, the trigger
   * references it with `aria-describedby`.
   */
  readonly children: Readonly<ReactElement>;
  /**
   * The side of the trigger that the tooltip appears on. `start` and
   * `end` follow the text direction: left and right in left-to-right
   * text, and reversed in right-to-left text. When that side has no
   * room, the tooltip flips to the opposite side.
   *
   * @default "top"
   */
  readonly side?: "bottom" | "end" | "start" | "top" | undefined;
  /**
   * The `id` of the tooltip's content element, which the trigger
   * references with `aria-describedby` while the tooltip is open. When
   * omitted, the library generates one. The trigger keeps its own `id`.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the tooltip's content element, a `<div>`, which is in the
   * DOM only while the tooltip is open: `null` until then. The trigger
   * keeps its own `ref`.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * A line or two of text that describes its trigger, shown next to it on
 * hover and on keyboard focus. It never opens on touch screens, so it
 * holds nothing the user must read. For the accessible name of an
 * icon-only button, use the `label` of an IconButton.
 */
function Tooltip(props: TooltipProps): ReactNode {
  return (
    <TooltipBox
      content={props.content}
      data={dataAttributesOf(props)}
      id={props.id}
      ref={props.ref}
      side={props.side}
    >
      {props.children}
    </TooltipBox>
  );
}

export { Tooltip };
export type { TooltipProps };
