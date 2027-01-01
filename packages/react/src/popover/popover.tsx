"use client";

import { PopoverAt } from "./popover-at.tsx";
import type { PopoverProps } from "./popover-props.ts";
import type { ReactNode } from "react";
import { useId } from "react";

/**
 * A non-modal overlay anchored to the button that opened it, for your
 * own content: a note with a link, a field, a few controls. Focus moves
 * into it, and the page behind stays usable. It closes with its trigger,
 * with Escape, with a click outside it and when focus leaves it, and
 * focus then returns to the trigger unless the user moved it elsewhere.
 * It opens on a click only, which a trigger that is `disabled` or in the
 * loading state (`busy`) ignores, so such a trigger opens nothing. The
 * box is in the DOM only while the popover is open.
 */
function Popover(props: PopoverProps): ReactNode {
  return <PopoverAt button={useId()} given={props} name="Popover" />;
}

export { Popover };
