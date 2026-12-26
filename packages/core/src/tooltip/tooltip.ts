import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { ARROW, ARROW_TIP } from "#src/parts/float-parts.ts";
import { LAYER } from "#src/parts/layer.ts";

/**
 * A part of a tooltip, named as Ark UI names it. `positioner` positions
 * `content`, the box that holds the text; `arrow` positions the arrow,
 * and `arrowTip` is the arrow itself.
 */
type TooltipPart = "positioner" | "content" | "arrow" | "arrowTip";

/** The options of the tooltip recipe. */
interface TooltipRecipeProps {
  /** Classes added to a part, for what the recipe does not set. */
  readonly classNames?: SlotClasses<TooltipPart> | undefined;
}

/**
 * The classes of each part of a tooltip, an overlay of text next to the
 * trigger it describes. They are written for Ark UI's Tooltip: the
 * content animates in and out by its `data-state`, `open` or `closed`,
 * from `--transform-origin`, and without animation while it has
 * `data-instant`, which says that the pointer came from another tooltip.
 * The arrow is a square of `--arrow-size` that Ark UI rotates onto a
 * corner and fills with `--arrow-background`, half of it past the edge
 * of the content.
 */
const tooltipRecipe: SlotRecipe<TooltipPart, TooltipRecipeProps> = sva({
  base: {
    // The arrow's square is 8 px, in the fill of the box.
    arrow: `[--arrow-background:var(--color-foreground)] ${ARROW}`,
    // Only the half past the box's edge is drawn, with an edge that is
    // transparent as the box's is: forced colors draws a point.
    arrowTip: `${ARROW_TIP} border-transparent`,
    // 240 px wide at most. Its edge is transparent, so that forced
    // colors, which drops a fill, draws the box. The arrow is placed from
    // the box, whether or not the box is moving.
    content:
      "relative max-w-60 origin-(--transform-origin) rounded-sm border border-transparent bg-foreground px-2 py-1 text-start text-xs/4.5 font-medium wrap-break-word text-background not-data-instant:data-[state=closed]:animate-tooltip-out not-data-instant:data-[state=open]:animate-tooltip-in",
    positioner: LAYER,
  },
  slots: ["positioner", "content", "arrow", "arrowTip"],
  variants: {},
});

export { tooltipRecipe };
export type { TooltipPart, TooltipRecipeProps };
