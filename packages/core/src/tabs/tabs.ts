import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a tabs component, by the name Ark UI gives it. `root`
 * contains `list`, the row or the column of tabs, and each `content`, a
 * panel; `trigger` is one tab of the list, and `indicator` the line
 * inside it, which shows while the tab is selected.
 */
type TabsPart = "root" | "list" | "trigger" | "indicator" | "content";

/** The layout of the tabs: a row above the panel, or a column next to it. */
type TabsOrientation = "horizontal" | "vertical";

/** The options of the recipe of a tabs component. */
interface TabsRecipeProps {
  /**
   * The layout of the tabs.
   *
   * @default "horizontal"
   */
  readonly orientation?: TabsOrientation | undefined;
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `root`, its width.
   */
  readonly classNames?: SlotClasses<TabsPart> | undefined;
}

/**
 * The classes of each part of a tabs component. A tab is styled as
 * selected by `aria-selected="true"`, which also shows the line inside
 * it, at its bottom edge in a row and at its end edge in a column, and
 * as disabled by the `disabled` attribute. A row that is wider than its
 * container scrolls horizontally, with no visible scrollbar. A panel
 * that is not selected must be `hidden`: the recipe sets no `display`
 * on it.
 */
const tabsRecipe: SlotRecipe<TabsPart, TabsRecipeProps> = sva({
  base: {
    // One that takes the focus, since it holds no control, shows the ring.
    content:
      "min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    // In the page only while its tab is selected, so that forced colors,
    // which draws every edge, draws it for that tab alone.
    indicator: "absolute hidden border-primary in-aria-selected:block",
    list: "flex border-border",
    // Never wider than its place: a row of tabs scrolls inside it. The
    // panel is 16 px from the tabs, by a gap, so that the ring of a panel
    // is around what it holds and off the rule of the tabs.
    root: "flex min-w-0 gap-4",
    // 40 px tall at least, and 44 px each way on a coarse pointer. Its
    // label never wraps. The ring is inside its edge, since a row that
    // scrolls cuts what is outside it.
    trigger:
      "relative inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground [transition:color_150ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring enabled:hover:text-foreground disabled:cursor-default disabled:opacity-50 aria-selected:text-foreground pointer-coarse:min-h-11 pointer-coarse:min-w-11",
  },
  defaultVariants: { orientation: "horizontal" },
  slots: ["root", "list", "trigger", "indicator", "content"],
  variants: {
    orientation: {
      horizontal: {
        indicator: "inset-x-0 bottom-0 border-b-2",
        // No bar is drawn: by the property where the browser has it, and
        // by the bar's own element in a WebKit older than 18.2.
        list: "overflow-x-auto border-b [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        root: "flex-col",
      },
      vertical: {
        content: "flex-1",
        indicator: "inset-y-0 end-0 border-e-2",
        list: "shrink-0 flex-col border-e",
        root: "flex-row",
      },
    },
  },
});

export { tabsRecipe };
export type { TabsOrientation, TabsPart, TabsRecipeProps };
