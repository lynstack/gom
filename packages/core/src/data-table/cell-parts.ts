/**
 * The classes of a cell and of a header of a data table. Each says where
 * it stands in `data-place`, the side it is pinned to in `data-pin`, and
 * whether it is the last one pinned there in `data-edge`: so every cell
 * of a table wears the same classes, and a row costs no recipe.
 *
 * Under 640 px of its own width a table is a list, or scrolls sideways
 * with its title in sight. What holds on one side of that width alone is
 * written under `@min-[40rem]/table` or `@max-[40rem]/table`.
 */

/** The shadow that parts the last pinned column from those that scroll under it, at the side they are hidden on. */
const EDGES =
  "group-data-hidden-start/viewport:data-[edge=start]:shadow-[1px_0_var(--color-border),8px_0_8px_-8px_color-mix(in_oklab,var(--color-foreground)_22%,transparent)] group-data-hidden-end/viewport:data-[edge=end]:shadow-[-1px_0_var(--color-border),-8px_0_8px_-8px_color-mix(in_oklab,var(--color-foreground)_22%,transparent)]";

/** Where a pinned cell stays: what its row writes in `--stick`, from the side it is pinned to. Under 640 px only the title stays. */
const STICKS =
  "@min-[40rem]/table:data-pin:sticky @min-[40rem]/table:data-pin:z-1 @min-[40rem]/table:data-[pin=start]:start-(--stick) @min-[40rem]/table:data-[pin=end]:end-(--stick)";

/** A column of numbers: at the end of its line, each digit as wide as the next, never on two lines. */
const NUMBERS =
  "data-numeric:text-end data-numeric:whitespace-nowrap data-numeric:tabular-nums";

/**
 * What a row is laid on: `card`, under the tint that the row names in
 * `--row-tint`. A pinned cell hides what scrolls under it, so the tint is
 * laid on a fill that lets nothing through.
 */
const GROUND =
  "bg-card bg-[image:linear-gradient(var(--row-tint),var(--row-tint))]";

const CELL: Readonly<Record<"base" | "list" | "listWide" | "scroll", string>> =
  {
    base: `${NUMBERS} text-start align-middle font-normal wrap-anywhere data-[place=actions]:text-end data-[place=title]:font-medium`,
    // A row of the list: its title and its aside on a line, its metas under
    // them, then its details, two to a line.
    list: [
      "@max-[40rem]/table:block @max-[40rem]/table:min-w-0",
      "@max-[40rem]/table:data-[place=title]:flex-1",
      "@max-[40rem]/table:data-[place=aside]:order-1 @max-[40rem]/table:data-[place=aside]:font-semibold",
      "@max-[40rem]/table:data-[place=meta]:order-3 @max-[40rem]/table:data-[place=meta]:text-xs/5 @max-[40rem]/table:data-[place=meta]:text-muted-foreground",
      "@max-[40rem]/table:data-[place=detail]:order-5 @max-[40rem]/table:data-[place=detail]:flex-[1_1_calc(50%-0.5rem)] @max-[40rem]/table:data-[place=detail]:mt-1.5 @max-[40rem]/table:data-[place=detail]:text-start @max-[40rem]/table:data-[place=detail]:text-xs/4.5",
      "@max-[40rem]/table:data-[place=detail]:before:block @max-[40rem]/table:data-[place=detail]:before:text-xs/4 @max-[40rem]/table:data-[place=detail]:before:text-muted-foreground @max-[40rem]/table:data-[place=detail]:before:content-[attr(data-label)]",
      "@max-[40rem]/table:data-[place=select]:absolute @max-[40rem]/table:data-[place=select]:start-0 @max-[40rem]/table:data-[place=select]:top-0",
      "@max-[40rem]/table:data-[place=actions]:absolute @max-[40rem]/table:data-[place=actions]:end-1.5 @max-[40rem]/table:data-[place=actions]:top-1.5 pointer-coarse:@max-[40rem]/table:data-[place=actions]:top-0",
    ].join(" "),
    listWide: [
      "@min-[40rem]/table:bg-card @min-[40rem]/table:bg-[image:linear-gradient(var(--row-tint),var(--row-tint))] @min-[40rem]/table:border-border @min-[40rem]/table:group-not-first/row:border-t",
      "@min-[40rem]/table:px-3 @min-[40rem]/table:first:not-data-[place=select]:ps-4 @min-[40rem]/table:last:not-data-[place=actions]:not-data-[place=filler]:pe-4 @min-[40rem]/table:data-[place=select]:px-0 @min-[40rem]/table:data-[place=filler]:px-0",
      STICKS,
      EDGES,
    ].join(" "),
    // Under 640 px the title alone stays in sight.
    scroll: [
      `${GROUND} border-border group-not-first/row:border-t`,
      "px-3 first:not-data-[place=select]:ps-4 last:not-data-[place=actions]:not-data-[place=filler]:pe-4 data-[place=select]:px-0 data-[place=filler]:px-0",
      STICKS,
      "@max-[40rem]/table:data-[place=title]:sticky @max-[40rem]/table:data-[place=title]:start-0 @max-[40rem]/table:data-[place=title]:z-1",
      EDGES,
    ].join(" "),
  };

/** The checkbox and the menu of a row, which have room of their own: a row is as tall as its words. */
const BESIDE_LIST =
  "@min-[40rem]/table:data-[place=select]:py-0 @min-[40rem]/table:data-[place=actions]:py-0";
const BESIDE_SCROLL = "data-[place=select]:py-0 data-[place=actions]:py-0";

/** The height of a cell on one line, its line included, which holds a badge or a small button too. */
const CELL_SIZES: Readonly<
  Record<"md" | "sm", Readonly<Record<"list" | "scroll", string>>>
> = {
  md: {
    list: `@min-[40rem]/table:h-11.25 @min-[40rem]/table:py-2 ${BESIDE_LIST}`,
    scroll: `h-11.25 py-2 ${BESIDE_SCROLL}`,
  },
  sm: {
    list: `@min-[40rem]/table:h-9.25 @min-[40rem]/table:py-1 ${BESIDE_LIST}`,
    scroll: `h-9.25 py-1 ${BESIDE_SCROLL}`,
  },
};

const HEAD: Readonly<Record<"base" | "scroll" | "wide", string>> = {
  base: `group/head sticky top-0 z-2 h-9.5 border-b border-border bg-card bg-[image:linear-gradient(var(--head-tint),var(--head-tint))] [--head-tint:color-mix(in_oklab,var(--color-muted)_50%,transparent)] px-3 first:not-data-[place=select]:ps-4 last:not-data-[place=actions]:not-data-[place=filler]:pe-4 text-start align-middle text-xs/4.5 font-medium whitespace-nowrap text-muted-foreground data-numeric:text-end data-[place=select]:px-0 data-[place=filler]:px-0 ${EDGES}`,
  // The name of a column may be as wide as a phone: in a narrow table the
  // title takes 148 px of it.
  scroll:
    "@max-[40rem]/table:data-[place=title]:w-37 @max-[40rem]/table:data-[place=title]:start-0 @max-[40rem]/table:data-[place=title]:z-3",
  wide: "w-(--width) @min-[40rem]/table:data-pin:z-3 @min-[40rem]/table:data-[pin=start]:start-(--stick) @min-[40rem]/table:data-[pin=end]:end-(--stick)",
};

/** A row of a table: a tint when the pointer is over it, and another while it is selected. */
const ROW =
  "group/row [--row-tint:transparent] not-data-selected:hover:[--row-tint:color-mix(in_oklab,var(--color-muted)_50%,transparent)] data-selected:[--row-tint:color-mix(in_oklab,var(--color-primary)_10%,transparent)] data-selected:forced-colors:outline-2 data-selected:forced-colors:-outline-offset-2 data-selected:forced-colors:outline-[Highlight]";

/** A row of the list, whose two empty lines part its title from its metas, and those from its details. */
const LIST_ROW: string = [
  "@max-[40rem]/table:relative @max-[40rem]/table:flex @max-[40rem]/table:flex-wrap @max-[40rem]/table:items-baseline @max-[40rem]/table:gap-x-2 @max-[40rem]/table:border-border @max-[40rem]/table:bg-card @max-[40rem]/table:bg-[image:linear-gradient(var(--row-tint),var(--row-tint))] @max-[40rem]/table:px-4 @max-[40rem]/table:py-3 @max-[40rem]/table:not-first:border-t",
  "group-data-selectable/table:@max-[40rem]/table:ps-12 group-data-actions/table:@max-[40rem]/table:pe-12",
  "@max-[40rem]/table:before:order-2 @max-[40rem]/table:before:mt-0.5 @max-[40rem]/table:before:basis-full @max-[40rem]/table:before:content-['']",
  "@max-[40rem]/table:after:order-4 @max-[40rem]/table:after:mt-0.5 @max-[40rem]/table:after:basis-full @max-[40rem]/table:after:content-['']",
].join(" ");

export { CELL, CELL_SIZES, HEAD, LIST_ROW, ROW };
