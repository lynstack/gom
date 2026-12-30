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

/** The width of the box: 224 px, 288 px, 384 px, or that of its content, 384 px at most. */
type PopoverSize = "sm" | "md" | "lg" | "fit";

/** The padding around the content of the box: none, or 16 px. */
type PopoverPadding = "none" | "md";

/** The options of the recipe of a popover. */
interface PopoverRecipeProps {
  /**
   * The width of `content`: 224 px for `sm`, 288 px for `md`, 384 px for
   * `lg`, and as wide as its content, up to 384 px, for `fit`.
   *
   * @default "md"
   */
  readonly size?: PopoverSize | undefined;
  /**
   * The padding of `body`: 16 px, or none.
   *
   * @default "md"
   */
  readonly padding?: PopoverPadding | undefined;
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
    // What the app puts in the box. With room around it, each thing is
    // 12 px under the one before. One that takes the focus to be scrolled
    // shows the ring inside its edge. Its corners are the box's, and
    // square under a heading, where a round one would cut the ends of a
    // line that goes from edge to edge.
    body: "flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-b-[inherit] not-[[data-part=heading]+*]:rounded-t-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
    // The arrow is placed from the box. Its width is its size's.
    content: `${PANEL} relative flex max-h-(--available-height) flex-col data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in`,
    description: "text-muted-foreground",
    heading: "flex shrink-0 flex-col gap-1 px-4 pt-4",
    positioner: LAYER,
    title: "font-semibold",
  },
  defaultVariants: { padding: "md", size: "md" },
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
  variants: {
    // The heading ends 12 px over the content, whatever room the body has.
    padding: {
      md: { body: "gap-3 p-4", heading: "-mb-1" },
      none: { heading: "pb-3" },
    },
    // The box is this wide, and never wider than the screen leaves it.
    size: {
      fit: { content: "w-max max-w-[min(24rem,var(--available-width))]" },
      lg: { content: "w-96 max-w-(--available-width)" },
      md: { content: "w-72 max-w-(--available-width)" },
      sm: { content: "w-56 max-w-(--available-width)" },
    },
  },
});

export { popoverRecipe };
export type { PopoverPadding, PopoverPart, PopoverRecipeProps, PopoverSize };
