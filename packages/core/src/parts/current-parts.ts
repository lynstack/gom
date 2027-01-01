/** The colors of what leads to a page while it is hovered, unless it is the page that is open. */
const HOVERED_PAGE =
  "not-aria-[current=page]:hover:bg-accent not-aria-[current=page]:hover:text-accent-foreground";

/**
 * The look of what stands for the page that is open, which is found by
 * its `aria-current="page"`: the tint of a selected item, which
 * forced-colors mode replaces with the system's selection color. It takes
 * the system's colors itself there: left to the browser, its words have a
 * plate behind them in their own color.
 */
const CURRENT_PAGE =
  "aria-[current=page]:bg-primary/10 aria-[current=page]:font-semibold aria-[current=page]:text-primary forced-colors:aria-[current=page]:bg-[Highlight] forced-colors:aria-[current=page]:text-[HighlightText] forced-colors:aria-[current=page]:outline-[Highlight] forced-colors:aria-[current=page]:forced-color-adjust-none";

export { CURRENT_PAGE, HOVERED_PAGE };
