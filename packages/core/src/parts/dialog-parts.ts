/**
 * The classes that a dialog and a sheet share, each without the room that
 * differs between the two: the surface, the title line with the button
 * that closes, the body and the actions.
 */

/** A surface that floats. It takes the focus when it opens, and the window that appears is the sign of it. */
const SURFACE =
  "flex w-full flex-col border-border bg-popover text-sm text-popover-foreground shadow-lg outline-none";

/** The title line, which stays while the body scrolls. */
const HEADER = "flex shrink-0 items-start justify-between gap-3 ps-5 pe-3";

/** The padding puts a title of one line level with the button that closes. */
const HEADING = "min-w-0 py-1.5";

const TITLE = "text-lg font-semibold";

const DESCRIPTION = "mt-1 text-muted-foreground";

/** What the button that closes adds to what every such button shares: 40 px, with a corner of 10 px, in the color of a quiet control. */
const CLOSE = "size-10 rounded-lg text-muted-foreground";

/** The cross in the button that closes. */
const ICON = "size-5";

/** The body, which scrolls. One that takes the focus to be scrolled shows the ring inside its edge. */
const BODY =
  "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-2.5 pb-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

/** The actions, at the end of a row, which wrap when they do not fit it. */
const FOOTER = "flex shrink-0 flex-wrap justify-end gap-2 px-5 pt-4";

export {
  BODY,
  CLOSE,
  DESCRIPTION,
  FOOTER,
  HEADER,
  HEADING,
  ICON,
  SURFACE,
  TITLE,
};
