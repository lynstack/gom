/**
 * The classes of a field: the frame of label, description and error
 * around a control, as the word is used in Ark UI and in shadcn/ui, and
 * the box that takes the typing. A text field and a text area wear both,
 * and a group of choices the words: each adds what its own control
 * needs. "Field" is the frame, never one control: the control of one
 * line is a text field.
 */

/** The column of a field: its words 6 px from its control, at 14 px. */
const COLUMN = "flex flex-col gap-1.5 text-sm";

/**
 * The column and its words. The whole dims when its control is disabled.
 * `label` and `text` are for a label that is shown: one that is hidden
 * takes other classes, which each recipe gives. A word too long for its
 * line breaks anywhere, a link or a name of a file with no space in it:
 * it never makes its column wider than its place.
 */
const WORDS: Readonly<
  Record<"errorText" | "helperText" | "label" | "root" | "text", string>
> = {
  errorText: "font-normal wrap-anywhere text-destructive",
  helperText: "font-normal wrap-anywhere text-muted-foreground",
  label: "font-medium wrap-anywhere",
  root: `${COLUMN} has-disabled:opacity-50`,
  text: "flex flex-col gap-0.5",
};

/**
 * A label that only a screen reader meets, and the words around it: the
 * label leaves the column, and the description stands in it alone, so
 * that no gap is left where the label was.
 */
const HIDDEN_LABEL = {
  label: "sr-only",
  text: "contents",
} as const;

/**
 * The text of what takes typing, and the width of its edge. On a coarse
 * pointer its text is 16 px, below which iOS zooms the page in.
 */
const TYPED =
  "border text-sm/6 font-normal text-foreground pointer-coarse:text-base/7";

/** The words that stand in an input with nothing typed, and its focus ring, on its edge. */
const INPUT =
  "placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring";

/**
 * The edge, the ground and the text of the box that takes typing: what
 * a box wears whether it is the input itself or holds one.
 */
const SURFACE: string = [
  TYPED,
  "border-input bg-card [transition:border-color_150ms]",
].join(" ");

/** The height of a box of one line: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px. */
type FieldSize = "compact" | "md";

/** The corner of the box at each size, which follows its height. */
const CORNERS: Readonly<Record<FieldSize, string>> = {
  compact: "rounded-md",
  md: "rounded-lg",
};

/** The padding above and under one line, which with the line makes the height of the box. */
const LINE_PADDING: Readonly<Record<FieldSize, string>> = {
  compact: "py-1.25 pointer-coarse:py-1.75",
  md: "py-1.75",
};

/** What a box that is the input itself takes from its size. */
const SIZES: Readonly<Record<FieldSize, string>> = {
  compact: `${CORNERS.compact} ${LINE_PADDING.compact}`,
  md: `${CORNERS.md} ${LINE_PADDING.md}`,
};

/**
 * The box that takes typing, as the input itself: its surface, its focus
 * ring and how it shows as invalid. Its corner and its padding above and
 * under are its size's (`SIZES`), and the padding at its sides its
 * recipe's, 12 px where nothing stands in the box. It is as tall as its
 * lines and its padding, and takes no height: a browser cuts the upper
 * mark of a capital with stacked accents, such as Ễ, in an input that is
 * taller than its line.
 */
const BOX: string = [SURFACE, INPUT, "aria-invalid:border-destructive"].join(
  " ",
);

/**
 * One line of text in an input: a value too long for it ends in an
 * ellipsis. Chromium and WebKit cut the placeholder at a box of its own,
 * as tall as its letters and no taller: it is cut at its sides alone, so
 * that the upper mark of Ễ is whole. WebKit gives that box no padding.
 * The button that they draw in a search once it holds text is gray, not in
 * a color of their own.
 */
const LINE =
  "text-ellipsis placeholder:overflow-x-clip placeholder:overflow-y-visible [&::-webkit-search-cancel-button]:cursor-pointer [&::-webkit-search-cancel-button]:opacity-70 [&::-webkit-search-cancel-button]:grayscale";

/** A box of one line, an input. */
const LINE_BOX: string = [BOX, LINE].join(" ");

/**
 * The box that takes typing, where it holds the input and what stands
 * beside it: a row with the surface of a field, which is styled as
 * focused and as invalid from its input.
 */
const HOLDING_BOX: string = [
  SURFACE,
  "flex has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring has-aria-invalid:border-destructive",
].join(" ");

/** The input in such a box, whose ground, edge and focus ring are the box's. */
const HELD_INPUT: string = [
  LINE,
  "bg-transparent outline-none placeholder:text-muted-foreground",
].join(" ");

/**
 * The buttons at the end of such a box. They are 3 px inside its edge,
 * and on a coarse pointer they reach over it, so that 44 px of button
 * make a box of 44 px.
 */
const HELD_ACTIONS =
  "flex shrink-0 p-0.75 pointer-coarse:-m-px pointer-coarse:p-0";

/** What stands beside the input and is only read: a press on it is the box's, which gives the input the focus. */
const READ = "pointer-events-none shrink-0 text-muted-foreground select-none";

/**
 * The parts of such a box where it holds one line, for a text field and
 * a number field: an icon and a prefix before the input, a suffix and
 * buttons after it. The input has the 12 px at the side where nothing
 * stands beside it, and what does keeps its own distance: 8 px after an
 * icon, 6 px after a prefix, and none after one that is `data-joined`,
 * whose end is the mark that what is typed goes on from. The ground that
 * a browser gives an input it has filled in follows the corners of the
 * box.
 */
const BESIDE: Readonly<
  Record<"actions" | "control" | "icon" | "input" | "prefix" | "suffix", string>
> = {
  actions: `${HELD_ACTIONS} items-center gap-0.5`,
  control: `${HOLDING_BOX} cursor-text items-center`,
  icon: `${READ} flex ps-3 pe-2 *:size-4`,
  input: `${HELD_INPUT} w-full min-w-0 flex-auto rounded-[inherit] first:ps-3 last:pe-3 not-last:pe-1.5`,
  prefix: `${READ} max-w-1/2 truncate not-data-joined:pe-1.5 first:ps-3`,
  suffix: `${READ} max-w-1/2 truncate last:pe-3 not-last:pe-1.5`,
};

/**
 * The column of a field that may hold buttons: it dims as a whole when
 * its input is disabled, and not for a button that is.
 */
const HOLDING_ROOT: string = [COLUMN, "has-[input:disabled]:opacity-50"].join(
  " ",
);

/**
 * Half as opaque inside a group that is disabled as a whole, for the
 * words of the group: a `<fieldset>` dims nothing by itself.
 */
const DIMMED = "in-disabled:opacity-50";

export {
  BESIDE,
  BOX,
  COLUMN,
  CORNERS,
  DIMMED,
  HELD_ACTIONS,
  HELD_INPUT,
  HIDDEN_LABEL,
  HOLDING_BOX,
  HOLDING_ROOT,
  INPUT,
  LINE,
  LINE_BOX,
  LINE_PADDING,
  SIZES,
  SURFACE,
  TYPED,
  WORDS,
};
export type { FieldSize };
