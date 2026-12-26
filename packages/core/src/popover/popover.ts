import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { ARROW, ARROW_TIP, PANEL } from "#src/parts/float-parts.ts";
import { LAYER } from "#src/parts/layer.ts";

/**
 * A part of a popover, by the name Ark UI gives it where it has one.
 * `positioner` places `content`, the box; `arrow` positions the arrow,
 * and `arrowTip` is the arrow itself; `heading` holds the `title` and
 * the `description`, and stays in place while `body`, your content,
 * scrolls.
 */
type PopoverPart =
  | "positioner"
  | "content"
  | "arrow"
  | "arrowTip"
  | "heading"
  | "title"
  | "description"
  | "body";

/** The width of the box: 224 px, 288 px or 384 px. */
type PopoverSize = "sm" | "md" | "lg";

/** The options of the recipe of a popover. */
interface PopoverRecipeProps {
  /**
   * The width of `content`: 224 px for `sm`, 288 px for `md`, 384 px
   * for `lg`.
   *
   * @default "md"
   */
  readonly size?: PopoverSize | undefined;
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `body`, the layout of its content. The width of `content`
   * is set by `size`: a class for another width would not override the
   * recipe's, and the order of the stylesheet would decide which of the
   * two applies.
   */
  readonly classNames?: SlotClasses<PopoverPart> | undefined;
}

/**
 * The classes of each part of a popover, an overlay anchored to the
 * button that opened it, for your own content. They are written for Ark
 * UI's Popover: the box animates in and out by its `data-state`, `open`
 * or `closed`, from `--transform-origin`, and is never wider or taller
 * than `--available-width` and `--available-height` on its positioner.
 * The arrow is a square of `--arrow-size` that Ark UI rotates by 45
 * degrees and fills with `--arrow-background`, half of it outside the
 * box's border. The arrow is inside the box, so the box cannot scroll:
 * its body does.
 */
const popoverRecipe: SlotRecipe<PopoverPart, PopoverRecipeProps> = sva({
  base: {
    // The arrow's square is 8 px, in the fill of the box.
    arrow: `[--arrow-background:var(--color-popover)] ${ARROW}`,
    // Its edge is the box's, which it covers where the two meet.
    arrowTip: `${ARROW_TIP} border-border`,
    // What the app puts in the box, each thing 12 px under the one
    // before. One that takes the focus to be scrolled shows the ring
    // inside its edge.
    body: "flex min-h-0 flex-col gap-3 overflow-y-auto overscroll-contain rounded-[inherit] p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
    // The arrow is placed from the box. Its width is its size's.
    content: `${PANEL} relative flex max-h-(--available-height) max-w-(--available-width) flex-col data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in`,
    description: "text-muted-foreground",
    // 12 px over the body, whose own room is 16 px.
    heading: "-mb-1 flex shrink-0 flex-col gap-1 px-4 pt-4",
    positioner: LAYER,
    title: "font-semibold",
  },
  defaultVariants: { size: "md" },
  slots: [
    "positioner",
    "content",
    "arrow",
    "arrowTip",
    "heading",
    "title",
    "description",
    "body",
  ],
  // The box is this wide, and never wider than the screen leaves it.
  variants: {
    size: {
      lg: { content: "w-96" },
      md: { content: "w-72" },
      sm: { content: "w-56" },
    },
  },
});

export { popoverRecipe };
export type { PopoverPart, PopoverRecipeProps, PopoverSize };
