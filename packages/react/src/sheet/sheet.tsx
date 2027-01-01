"use client";

import type { ReactNode } from "react";
import { SheetGiven } from "./sheet-given.tsx";
import type { SheetProps } from "./sheet-props.ts";

/**
 * A bottom sheet: a modal dialog that slides up from the bottom edge of
 * the viewport, as wide as the viewport up to 640 px, and that the user
 * drags down to close. While it is open, the page behind it cannot be
 * clicked, scrolled or reached with the keyboard. When it closes, focus
 * returns to the element that had it. It is in the DOM only while it is
 * open.
 */
function Sheet(props: SheetProps): ReactNode {
  return <SheetGiven given={props} />;
}

export { Sheet };
