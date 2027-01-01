/**
 * The line of a switch, a `<label>`, all of which takes the press: what a
 * switch that stands alone and one that is a row of an accordion share.
 * It is the mark that the track and the thumb read the input's state
 * from, and `relative`, so that the hidden input stays in it: a page
 * scrolls to what takes the focus. A disabled or a busy one takes no
 * pointer.
 */
const SWITCH_LINE =
  "group relative flex cursor-pointer items-start justify-between gap-3 text-sm has-disabled:pointer-events-none has-disabled:opacity-50 has-aria-disabled:pointer-events-none has-aria-disabled:opacity-50";

export { SWITCH_LINE };
