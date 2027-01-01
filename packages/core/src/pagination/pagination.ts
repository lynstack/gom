import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { CHANGES, EDGELESS } from "#src/parts/button-parts.ts";

/**
 * A part of a pagination, under the name Ark UI gives it where it has
 * one. `body` is the row, `prevTrigger` and `nextTrigger` are its arrows,
 * `list` holds an `item` for each page and an `ellipsis` for the pages
 * left out, and `status` is what stands in their place where there is no
 * room for them: the number of the current page, and the `total`.
 */
type PaginationPart =
  | "root"
  | "body"
  | "prevTrigger"
  | "list"
  | "item"
  | "ellipsis"
  | "status"
  | "total"
  | "nextTrigger";

/** The height of a pagination: 32 or 40 px, and 44 px on touch screens (`pointer: coarse`). */
type PaginationSize = "sm" | "md";

/** The options of the pagination recipe. */
interface PaginationRecipeProps {
  /**
   * The height of the row: 32 or 40 px.
   *
   * @default "md"
   */
  readonly size?: PaginationSize | undefined;
  /**
   * Whether the pages are few enough to fit a phone, four at most: they
   * are then shown at any width.
   *
   * @default false
   */
  readonly few?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, and where the row stands in it, `justify-center`.
   */
  readonly classNames?: SlotClasses<PaginationPart> | undefined;
}

/** What each control of the row is, a page or an arrow: a button of its own color, square until its number is wider. */
const CONTROL = `${EDGELESS} ${CHANGES} border border-transparent px-1.5 text-sm text-muted-foreground pointer-coarse:h-11`;

/** What a control of the row that can be pressed shows when hovered. */
const HOVERED = "hover:bg-accent hover:text-accent-foreground";

/** The measures of a control of each size. */
const MEASURES = {
  md: "h-10 min-w-10 rounded-lg",
  sm: "h-8 min-w-8 rounded-md",
} as const;

/**
 * The class names of each part of a pagination: a row of pages 4 px
 * apart between two arrows, on no background. The current page has the
 * tint of a selected item, which forced-colors mode replaces with the
 * system's selection color, and is found by its `aria-current="page"`.
 * It takes the system's colors itself there: left to the browser, a
 * number has a plate behind it in the color of the number.
 * The root is a container: where it is narrower than 480 px, `status`
 * takes the place of the pages, whatever the width of the screen.
 */
const paginationRecipe: SlotRecipe<PaginationPart, PaginationRecipeProps> = sva(
  {
    base: {
      body: "flex items-center gap-1",
      ellipsis:
        "flex items-center justify-center text-muted-foreground *:size-5 pointer-coarse:size-11",
      item: `${CONTROL} font-medium tabular-nums not-aria-[current=page]:hover:bg-accent not-aria-[current=page]:hover:text-accent-foreground aria-[current=page]:bg-primary/10 aria-[current=page]:font-semibold aria-[current=page]:text-primary forced-colors:aria-[current=page]:bg-[Highlight] forced-colors:aria-[current=page]:text-[HighlightText] forced-colors:aria-[current=page]:outline-[Highlight] forced-colors:aria-[current=page]:forced-color-adjust-none`,
      list: "flex items-center gap-1",
      nextTrigger: `${CONTROL} ${HOVERED}`,
      prevTrigger: `${CONTROL} ${HOVERED}`,
      // Never wider than its place, and as wide as it, or a row that
      // holds it would give a container no width.
      root: "@container flex w-full min-w-0",
      // Wide enough for `99 / 99`, so that the arrows stand still.
      status:
        "min-w-18 text-center text-sm font-medium tabular-nums @min-[30rem]:hidden",
      total: "font-normal text-muted-foreground",
    },
    defaultVariants: { few: false, size: "md" },
    slots: [
      "root",
      "body",
      "prevTrigger",
      "list",
      "item",
      "ellipsis",
      "status",
      "total",
      "nextTrigger",
    ],
    variants: {
      few: { false: { list: "@max-[30rem]:hidden" }, true: {} },
      size: {
        md: {
          ellipsis: "size-10",
          item: MEASURES.md,
          nextTrigger: `${MEASURES.md} *:size-5`,
          prevTrigger: `${MEASURES.md} *:size-5`,
        },
        sm: {
          ellipsis: "size-8",
          item: MEASURES.sm,
          nextTrigger: `${MEASURES.sm} *:size-4`,
          prevTrigger: `${MEASURES.sm} *:size-4`,
        },
      },
    },
  },
);

export { pageSlots, pageWithin } from "./page-slots.ts";
export { paginationRecipe };
export type { PageSlot } from "./page-slots.ts";
export type { PaginationPart, PaginationRecipeProps, PaginationSize };
