import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a breadcrumb. Ark UI has none, so the names are plain ones:
 * `list` is the row, and each `item` of it holds a `link` to a page
 * above, or the `current` page, or the menu of the pages left out, after
 * a `separator`.
 */
type BreadcrumbPart =
  "root" | "list" | "item" | "separator" | "link" | "current";

/**
 * Where an item of a breadcrumb stands: a page above that shows only
 * where there is room (`wide`), or what takes its place where there is
 * none (`narrow`), the page just above (`parent`), or the page itself
 * (`current`).
 */
type BreadcrumbPlace = "current" | "narrow" | "parent" | "wide";

/** The options of the breadcrumb recipe, for one item of the row. */
interface BreadcrumbRecipeProps {
  /**
   * Where the item stands in the path.
   *
   * @default "parent"
   */
  readonly place?: BreadcrumbPlace | undefined;
  /**
   * Whether the item is the first of the row: its text is then in line
   * with what stands above and below the row.
   *
   * @default false
   */
  readonly lead?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin and grid placement.
   */
  readonly classNames?: SlotClasses<BreadcrumbPart> | undefined;
}

/** The name of a page, 32 px tall, and 44 px on a coarse pointer, cut where it has no room. */
const NAME = "block min-w-0 truncate px-2 py-1.5 pointer-coarse:py-3";

/**
 * The class names of each part of a breadcrumb: the pages above in the
 * muted color, a chevron between two, and the current page in the color
 * of the text. It is one row at any width: the root is a container, and
 * where it is narrower than 480 px only the page just above and the
 * current one show. The current page is cut first, and the page above it
 * takes half the row at most.
 */
const breadcrumbRecipe: SlotRecipe<BreadcrumbPart, BreadcrumbRecipeProps> = sva(
  {
    base: {
      current: `${NAME} font-medium text-foreground`,
      item: "min-w-0 items-center",
      link: `${NAME} max-w-56 rounded-md text-muted-foreground [transition:color_150ms,background-color_150ms] hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`,
      list: "flex min-w-0 items-center text-sm",
      root: "@container w-full min-w-0",
      separator: "shrink-0 text-muted-foreground *:size-3.5",
    },
    defaultVariants: { lead: false, place: "parent" },
    slots: ["root", "list", "item", "separator", "link", "current"],
    variants: {
      lead: {
        false: {},
        true: { item: "-ms-2" },
      },
      place: {
        current: { item: "flex" },
        narrow: { item: "flex shrink-0 @min-[30rem]:hidden" },
        // It gives way only once the current page has no more to give.
        parent: { item: "flex max-w-[50cqi] shrink-[0.0001]" },
        wide: { item: "flex @max-[30rem]:hidden" },
      },
    },
  },
);

export { breadcrumbRecipe };
export type { BreadcrumbPart, BreadcrumbPlace, BreadcrumbRecipeProps };
