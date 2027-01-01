import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a table, each an element that HTML has for it. `root` is the
 * box around the `<table>`, which scrolls; `caption` holds the `label`,
 * the name of the table; `header`, `body` and `footer` hold the rows;
 * `head` names a column or a row, and `cell` holds what a row says.
 */
type TablePart =
  | "root"
  | "table"
  | "caption"
  | "label"
  | "header"
  | "body"
  | "footer"
  | "head"
  | "cell";

/** What stands around the rows: lines alone, or a card. */
type TableVariant = "plain" | "card";

/** The height of a row on one line: 37 or 45 px, with its line. */
type TableSize = "sm" | "md";

/** The options of the table recipe. */
interface TableRecipeProps {
  /**
   * What stands around the rows: `plain`, lines between them, or `card`,
   * a card that holds them all.
   *
   * @default "plain"
   */
  readonly variant?: TableVariant | undefined;
  /**
   * Whether the name of the table is hidden, and only read by a screen
   * reader.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Whether a `head` names its row, and not its column.
   *
   * @default false
   */
  readonly ofRow?: boolean | undefined;
  /**
   * Whether a `head` or a `cell` is of a column of numbers.
   *
   * @default false
   */
  readonly numeric?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, the most height it takes; on a `head`, the
   * width of its column.
   */
  readonly classNames?: SlotClasses<TablePart> | undefined;
}

/** A column of numbers: at the end of its line, each digit as wide as the next, never on two lines. */
const NUMBERS = "text-end whitespace-nowrap tabular-nums";

/** The sides of a head or of a cell: 12 px, none at the edge of a plain table, and 16 px at the edge of a card. */
const SIDES =
  "px-3 first:ps-0 last:pe-0 group-data-[variant=card]/table:first:ps-4 group-data-[variant=card]/table:last:pe-4";

/** What stands in a row under the header: 12 px above and below, or 8 px, under the line that parts it from the row before. */
const IN_A_ROW = "border-t border-border py-3 group-data-[size=sm]/table:py-2";

/**
 * The class names of each part of a table. The root is a named group,
 * `group/table`, and says its variant and its size in `data-variant` and
 * `data-size`, which the heads and the cells read: they are drawn by a
 * server, or in their hundreds, and none is told by the table.
 *
 * The lines are borders of the cells, since a border of a collapsed table
 * does not follow a header that sticks. The header sticks in a card
 * alone, whose fill hides the rows that pass under it.
 */
const tableRecipe: SlotRecipe<TablePart, TableRecipeProps> = sva({
  base: {
    // With no header, the first row has no line above it.
    body: "[caption+&]:*:first:*:border-t-0",
    caption: "text-start font-semibold",
    cell: `${SIDES} ${IN_A_ROW}`,
    footer: "font-semibold",
    head: SIDES,
    header: "text-xs/4.5 whitespace-nowrap text-muted-foreground",
    // In sight while the table scrolls sideways under it.
    label: "sticky inline-block",
    // What is placed in it, and the layer of its header, stay within it.
    root: "group/table relative isolate min-w-0 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    table: "w-full border-separate border-spacing-0 text-sm",
  },
  // The room around the name depends on both.
  compoundVariants: [
    {
      classNames: { caption: "pb-3" },
      variants: { labelHidden: false, variant: "plain" },
    },
    {
      classNames: { caption: "border-b border-border px-4 py-3.5" },
      variants: { labelHidden: false, variant: "card" },
    },
  ],
  defaultVariants: {
    labelHidden: false,
    numeric: false,
    ofRow: false,
    variant: "plain",
  },
  slots: [
    "root",
    "table",
    "caption",
    "label",
    "header",
    "body",
    "footer",
    "head",
    "cell",
  ],
  variants: {
    labelHidden: { false: {}, true: { caption: "sr-only" } },
    numeric: {
      false: { head: "text-start" },
      true: { cell: NUMBERS, head: NUMBERS },
    },
    ofRow: {
      false: {
        head: "py-2.5 font-medium group-data-[size=sm]/table:py-2 group-data-[variant=card]/table:sticky group-data-[variant=card]/table:top-0 group-data-[variant=card]/table:z-1 group-data-[variant=card]/table:bg-card group-data-[variant=card]/table:bg-[image:linear-gradient(color-mix(in_oklab,var(--color-muted)_50%,transparent)_0_100%)]",
      },
      true: { head: `${IN_A_ROW} font-medium in-[tfoot]:font-semibold` },
    },
    variant: {
      card: {
        label: "start-4",
        root: "rounded-2xl border border-border bg-card text-card-foreground",
      },
      plain: { label: "start-0" },
    },
  },
});

export { tableRecipe };
export type { TablePart, TableRecipeProps, TableSize, TableVariant };
