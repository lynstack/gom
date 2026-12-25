import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a toolbar. `root` is the row of tools, and `separator` the
 * line between two groups of them, named as Ark UI names it in its Menu.
 */
type ToolbarPart = "root" | "separator";

/** How a toolbar handles tools that do not fit its width: continue on a second line, or scroll horizontally in one. */
type ToolbarOverflow = "scroll" | "wrap";

/** The options of the toolbar recipe. */
interface ToolbarRecipeProps {
  /**
   * How the toolbar handles tools that do not fit its width.
   *
   * @default "wrap"
   */
  readonly overflow?: ToolbarOverflow | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, placement in a row.
   */
  readonly classNames?: SlotClasses<ToolbarPart> | undefined;
}

/**
 * The class names of each part of a toolbar: a row of buttons 4 px
 * apart, with no background and no border of its own, and a line 20 px
 * tall between two groups of them, for an `<hr>`. The line is a border,
 * which forced-colors mode renders, where it would drop a background.
 */
const toolbarRecipe: SlotRecipe<ToolbarPart, ToolbarRecipeProps> = sva({
  base: {
    // Never wider than its place: its tools wrap or scroll inside it.
    root: "flex min-w-0 items-center gap-1",
    // 8 px from each tool: the gap of the row, and 4 px of its own.
    separator: "mx-1 h-5 shrink-0 border-s border-t-0 border-border",
  },
  defaultVariants: { overflow: "wrap" },
  slots: ["root", "separator"],
  variants: {
    overflow: {
      // One line, with no bar drawn: the focus scrolls it. A word in it
      // never wraps, so that no tool gives up its width, and it keeps
      // 4 px around its tools, since a row that scrolls cuts the ring of
      // a tool at its edge. `scrollbar-width` came to Safari in 18.2,
      // and the pseudo-element hides the bar in a WebKit before it.
      scroll: {
        root: "overflow-x-auto p-1 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
      },
      wrap: { root: "flex-wrap" },
    },
  },
});

export { toolbarRecipe };
export type { ToolbarOverflow, ToolbarPart, ToolbarRecipeProps };
