/**
 * The classes that a choice of a radio group and a checkbox share: the
 * line that takes the press, what is drawn at its start for its native
 * input, a circle or a box, and the column of the words after it. The
 * words themselves are a field's, of `field-parts.ts`. Each adds what
 * its own needs: a corner, and the mark that is drawn in it.
 */
const CHOICE = {
  // 16 px, with an edge. The margin puts it level with the first line of
  // the label.
  box: "mt-0.5 flex size-4 shrink-0 items-center justify-center border [transition:background-color_150ms,border-color_150ms]",
  content: "flex min-w-0 flex-col gap-0.5",
  empty: "border-input bg-card",
  // The column of a group of them. A fieldset is never narrower than its
  // content unless told so.
  fieldset: "flex min-w-0 flex-col gap-1.5 text-sm",
  // Between what is drawn for the input and its words: 10 px.
  gap: "gap-2.5",
  // The edge stays when the choice holds, transparent, for forced colors.
  held: "group-has-checked:border-transparent group-has-checked:bg-primary",
  // The fill of what is hovered, under a pointer anywhere on the line.
  hovered: "group-hover:group-not-has-checked:bg-accent",
  // Hidden from the eye, and still what takes the focus and the keys.
  // `relative` on the line keeps it there: a page scrolls to what takes
  // the focus.
  input: "sr-only",
  // A `<label>`, all of which takes the press, and the mark that what is
  // drawn for the input reads the input's state from.
  line: "group relative flex cursor-pointer items-start has-disabled:pointer-events-none has-disabled:opacity-50",
  // 32 px tall with one line of words, and 44 px on a coarse pointer.
  padded: "py-1.5 pointer-coarse:py-3",
  // The focus ring, 2 px wide and 2 px away.
  ring: "group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-2 group-has-focus-visible:outline-ring",
} as const;

export { CHOICE };
