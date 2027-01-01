import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { CURRENT_PAGE, HOVERED_PAGE } from "#src/parts/current-parts.ts";
import { GROWS } from "#src/parts/grow-parts.ts";

/**
 * A part of a sidebar, under the name Ark UI gives the like part of its
 * Menu or of its Accordion where it has one.
 *
 * `root` is the navigation. `header` holds the app's logo, `headerIcon`,
 * and its name, `headerText`; `body` scrolls; `collapse` is the line of
 * the button that collapses the sidebar; `footer` holds what stays in
 * sight. An `itemGroup` has an `itemGroupLabel`, its name, which gives
 * way to a `separator` once collapsed, and a `list` of rows.
 *
 * A row is an `item`, or a `triggerItem` where it opens the pages under
 * it, in a `submenu` that holds them both. It holds an `icon`, the
 * `itemText`, a `count` with the `mark` that stands for it once
 * collapsed, and the arrow, `itemIndicator`. The pages under a row are in
 * `itemContent`, which grows, and in `itemBody`, which indents them. Once collapsed they are in a popover, under its
 * `popoverLabel`, in `popoverBody`.
 */
type SidebarPart =
  | "root"
  | "header"
  | "headerIcon"
  | "headerText"
  | "body"
  | "collapse"
  | "footer"
  | "itemGroup"
  | "itemGroupLabel"
  | "separator"
  | "list"
  | "item"
  | "submenu"
  | "triggerItem"
  | "icon"
  | "itemText"
  | "count"
  | "mark"
  | "itemIndicator"
  | "itemContent"
  | "itemBody"
  | "popoverLabel"
  | "popoverBody";

/** The options of the sidebar recipe. */
interface SidebarRecipeProps {
  /**
   * Whether the sidebar is a column of icons, 60 px wide, in place of
   * 256 px.
   *
   * @default false
   */
  readonly collapsed?: boolean | undefined;
  /**
   * Whether the sidebar is in a sheet, which gives it its width and
   * scrolls, and not a column beside the page. A column is hidden under
   * 768 px.
   *
   * @default false
   */
  readonly sheet?: boolean | undefined;
  /**
   * Whether a row is one of the pages under another row. It has no icon,
   * and its text starts where that of the row does.
   *
   * @default false
   */
  readonly nested?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, height and place, `sticky top-0 h-dvh`.
   */
  readonly classNames?: SlotClasses<SidebarPart> | undefined;
}

/** A word, a number or a line that leaves as the sidebar collapses, or comes. It is there all along, so that nothing moves and a name is whole. */
const FADES = "[transition:opacity_100ms_ease-out]";

/**
 * A row: 36 px tall, and 44 px on touch screens (`pointer: coarse`). Its
 * focus ring is inside its edge, where the body that scrolls cuts
 * nothing. It cuts what is wider than itself, as it narrows.
 */
const ROW =
  "relative flex min-h-9 w-full min-w-0 cursor-pointer items-center gap-2 overflow-clip rounded-md pe-2.5 text-start text-sm font-medium text-muted-foreground [transition:background-color_150ms,color_150ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring pointer-coarse:min-h-11";

/**
 * A row whose pages are out of sight, `data-folded`, and hold the page
 * that is open: it takes the look of that page, so that the sidebar
 * always says where the user is. The row finds it by itself, in its
 * group, `group/submenu`.
 */
const HOLDS_CURRENT =
  "data-folded:group-has-[[aria-current=page]]/submenu:bg-primary/10 data-folded:group-has-[[aria-current=page]]/submenu:font-semibold data-folded:group-has-[[aria-current=page]]/submenu:text-primary forced-colors:data-folded:group-has-[[aria-current=page]]/submenu:bg-[Highlight] forced-colors:data-folded:group-has-[[aria-current=page]]/submenu:text-[HighlightText] forced-colors:data-folded:group-has-[[aria-current=page]]/submenu:outline-[Highlight] forced-colors:data-folded:group-has-[[aria-current=page]]/submenu:forced-color-adjust-none";

/**
 * The class names of each part of a sidebar, a column on the background
 * of the page with a line at its end.
 *
 * Collapsing moves nothing sideways: each row starts with a place of
 * 28 px, whose middle is 30 px from the edge, for an icon of 20 px or an
 * avatar of 28 px. The words stay in the page and fade, as the column
 * cuts them. Its width is the one width that the library animates: what
 * stands beside it has to move, and no transform makes room.
 *
 * The root sets no height: it is as tall as the row it stands in, or as
 * tall as the app says.
 */
const sidebarRecipe: SlotRecipe<SidebarPart, SidebarRecipeProps> = sva({
  base: {
    collapse: "shrink-0 px-3 pt-2 last:pb-3",
    count: `ms-auto shrink-0 text-xs/4.5 font-medium tabular-nums ${FADES}`,
    footer: "flex flex-col gap-0.5",
    header:
      "flex min-h-13 shrink-0 items-center gap-2 ps-4 pe-3 pt-3 pb-1 text-sm font-semibold",
    headerIcon: "grid size-7 shrink-0 place-items-center",
    headerText: `min-w-0 flex-1 truncate ${FADES}`,
    icon: "grid size-7 shrink-0 place-items-center *:[svg]:size-5",
    item: `${ROW} ${HOVERED_PAGE} ${CURRENT_PAGE} aria-expanded:bg-accent aria-expanded:text-accent-foreground`,
    // The line of the pages is on the axis of the icons, and their words
    // start where those of the row do.
    itemBody: "ms-4.5 border-s border-border ps-1.75 pt-0.5",
    itemContent: GROWS,
    itemGroup: "relative not-first:mt-2",
    itemGroupLabel: `block truncate px-2.5 text-xs/7 font-medium text-muted-foreground ${FADES}`,
    itemIndicator:
      "ms-auto size-4 shrink-0 [transition:rotate_150ms_ease-out,opacity_100ms_ease-out] data-[state=open]:rotate-180",
    itemText: `min-w-0 flex-1 truncate ${FADES}`,
    list: "space-y-0.5",
    mark: `absolute end-1 top-1 size-2 rounded-full bg-primary ${FADES}`,
    popoverBody: "px-1.5 pb-1.5",
    popoverLabel:
      "block px-5 pt-3 pb-1 text-xs/4.5 font-medium text-muted-foreground",
    separator: `absolute inset-x-0 top-3.5 h-px bg-border ${FADES}`,
    submenu: "group/submenu",
    triggerItem: `${ROW} ps-1 hover:bg-accent hover:text-accent-foreground data-floating:bg-accent data-floating:text-accent-foreground ${HOLDS_CURRENT}`,
  },
  compoundVariants: [
    {
      classNames: { root: "w-64" },
      variants: { collapsed: false, sheet: false },
    },
    // A bar that takes room, as on Windows, would leave none for the
    // icons. `scrollbar-width` came to Safari in 18.2, and the
    // pseudo-element serves those before it.
    {
      classNames: {
        body: "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        root: "w-15",
      },
      variants: { collapsed: true, sheet: false },
    },
  ],
  defaultVariants: { collapsed: false, nested: false, sheet: false },
  slots: [
    "root",
    "header",
    "headerIcon",
    "headerText",
    "body",
    "collapse",
    "footer",
    "itemGroup",
    "itemGroupLabel",
    "separator",
    "list",
    "item",
    "submenu",
    "triggerItem",
    "icon",
    "itemText",
    "count",
    "mark",
    "itemIndicator",
    "itemContent",
    "itemBody",
    "popoverLabel",
    "popoverBody",
  ],
  variants: {
    collapsed: {
      false: { mark: "opacity-0", separator: "opacity-0" },
      true: {
        count: "opacity-0",
        headerText: "opacity-0",
        itemGroupLabel: "opacity-0",
        itemIndicator: "opacity-0",
        itemText: "opacity-0",
      },
    },
    nested: { false: { item: "ps-1" }, true: { item: "ps-3.5" } },
    sheet: {
      false: {
        body: "min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-2",
        footer:
          "shrink-0 px-3 pb-3 not-[[data-part=collapse]+*]:pt-2 [[data-part=collapse]+&]:pt-0.5",
        root: "flex shrink-0 flex-col overflow-clip border-e border-border [transition:width_200ms_ease-out] max-md:hidden",
      },
      // The rows reach 8 px into the margins of the sheet, so that their
      // icons start where its title does.
      true: {
        footer: "mt-2 border-t border-border pt-2",
        root: "-mx-2 pb-2",
      },
    },
  },
});

export { sidebarRecipe };
export type { SidebarPart, SidebarRecipeProps };
