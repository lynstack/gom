import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

import { TONES } from "#src/parts/tone-parts.ts";

/** The meaning of a badge, shown by its color: a neutral fact, your app's own accent, or a result. */
type BadgeVariant =
  "neutral" | "primary" | "success" | "warning" | "destructive";

/** The options of the badge recipe. */
interface BadgeRecipeProps {
  /**
   * The meaning of the badge, shown by its color.
   *
   * @default "neutral"
   */
  readonly variant?: BadgeVariant | undefined;
  /** Classes for what the recipe does not set: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/**
 * The classes of a badge, for a `<span>` or for another element styled
 * as one, such as a list item. A badge is 24 px tall on one line, and
 * text too long for its line wraps. The two tints are measured over the
 * page, a card and a popover.
 */
const badgeRecipe: Recipe<BadgeRecipeProps> = cva({
  base: "inline-flex items-center justify-center gap-1 rounded-full border px-2 py-0.5 text-xs/4.5 font-medium tabular-nums",
  defaultVariants: { variant: "neutral" },
  // Each keeps an edge, so that forced colors draws every one as a pill.
  variants: {
    variant: {
      ...TONES,
      primary: "border-transparent bg-primary/10 text-primary",
    },
  },
});

export { badgeRecipe };
export type { BadgeRecipeProps, BadgeVariant };
