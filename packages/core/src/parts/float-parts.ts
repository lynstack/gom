/**
 * The classes that what floats beside a button or a control shares: the
 * box of a menu and of a popover, the arrow of a popover and of a
 * tooltip, the list of a select and of a combobox, and the items of a list
 * that floats: a menu's, a select's and a combobox's.
 * They are written for Ark UI, which places the box and its arrow, and
 * says which item has the focus.
 */

/**
 * The look of a box that floats, whatever places it: on `popover`, with
 * an edge and a shadow, and a corner of 14 px.
 */
const BOX =
  "rounded-xl border border-border bg-popover text-sm text-popover-foreground shadow-float";

/**
 * A box that floats beside the button that opened it. It grows from
 * `--transform-origin`, where Ark UI says its button is. It takes the
 * focus when it opens, and the box that appears is the sign of it.
 */
const PANEL: string = ["origin-(--transform-origin)", BOX, "outline-none"].join(
  " ",
);

/**
 * The list of options that floats under a control, a select's and a
 * combobox's: as wide as its control at least, and wider for a longer
 * option, to 320 px. Never taller than 288 px: eight options and most of
 * a ninth, which shows that the list scrolls. It appears and leaves by
 * its `data-state`.
 */
const OPTIONS: string = [
  PANEL,
  "max-h-[min(18rem,var(--available-height))] max-w-[min(20rem,var(--available-width))] min-w-(--reference-width) overflow-y-auto overscroll-contain p-1 font-medium data-[state=closed]:animate-select-out data-[state=open]:animate-select-in",
].join(" ");

/** Where an arrow stands: a square of 8 px, as Ark UI reads its size. */
const ARROW = "[--arrow-size:--spacing(2)]";

/**
 * The arrow itself, which Ark UI turns on its corner and fills with
 * `--arrow-background`: only the half past the box's edge is drawn, with
 * an edge, whose color is the box's own.
 */
const ARROW_TIP = "border [clip-path:polygon(0_0,100%_0,0_100%)]";

/**
 * How an item of a list shows its state, whatever its measures. Ark UI
 * marks the one that has the focus with `data-highlighted`: the focus
 * ring shows inside its edge, unless the pointer is over it, since the
 * ring is for the keys, unless a pointer opened the list and no key has
 * been pressed since (`data-by-pointer` on the list), and unless it holds
 * a list of its own open (`data-state="open"`), where the focus then is.
 * There its outline is transparent, so that forced colors, which drops a fill, still draws the
 * item. One that is disabled (`data-disabled`) is half as opaque.
 */
const ITEM_STATES =
  "flex cursor-pointer items-center data-disabled:cursor-default data-disabled:opacity-50 data-highlighted:outline-2 data-highlighted:-outline-offset-2 data-highlighted:not-hover:not-data-[state=open]:not-[[data-by-pointer]_*]:outline-ring in-data-by-pointer:data-highlighted:outline-transparent data-highlighted:hover:outline-transparent data-highlighted:data-[state=open]:outline-transparent";

/**
 * An item of a list that floats: 32 px tall at least, and 44 px on a
 * coarse pointer, with a corner of 10 px, the list's less the room
 * between them.
 */
const ITEM: string = [
  ITEM_STATES,
  "min-h-8 gap-2 rounded-md px-2 py-1.5 pointer-coarse:min-h-11",
].join(" ");

/** The fill and the text of the item that has the focus: `accent`, with `accent-foreground`. */
const ITEM_FOCUSED =
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground";

/** The heading of a group of items: 12 px on an 18 px line, in `muted-foreground`. */
const ITEM_GROUP_LABEL = "px-2 pt-1.5 pb-1 text-xs/4.5 text-muted-foreground";

/** What the user typed, marked in the label of an item. */
const ITEM_MATCH = "rounded-xs bg-highlight text-highlight-foreground";

/** What stands at the end of an item, 16 px: the check of the one that holds, an arrow. */
const ITEM_END = "ms-auto size-4 shrink-0";

export {
  ARROW,
  ARROW_TIP,
  BOX,
  ITEM,
  ITEM_END,
  ITEM_FOCUSED,
  ITEM_GROUP_LABEL,
  ITEM_MATCH,
  ITEM_STATES,
  OPTIONS,
  PANEL,
};
