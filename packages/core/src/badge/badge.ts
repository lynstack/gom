import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

import { EDGES, TONES } from "#src/parts/tone-parts.ts";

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
  /**
   * Shows the edge of the badge, in the color of its variant, for a
   * status that must be seen among other text.
   *
   * @default false
   */
  readonly outlined?: boolean | undefined;
  /** Classes for what the recipe does not set: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

const VARIANTS = [
  "neutral",
  "primary",
  "success",
  "warning",
  "destructive",
] as const;

/**
 * The classes of a badge, for a `<span>` or for another element styled
 * as one, such as a list item. A badge is 24 px tall on one line, and
 * text too long for its line wraps. The two tints are measured over the
 * page, a card and a popover.
 */
const badgeRecipe: Recipe<BadgeRecipeProps> = cva({
  base: "inline-flex items-center justify-center gap-1 rounded-full border px-2 py-0.5 text-xs/4.5 font-medium tabular-nums",
  // The color of the edge depends on both: seen, it is that of the words,
  // or that of a control's edge on neutral, whose words are the page's.
  compoundVariants: [
    ...VARIANTS.map((variant: BadgeVariant) => ({
      className: variant === "primary" ? "border-transparent" : EDGES[variant],
      variants: { outlined: false, variant },
    })),
    ...VARIANTS.map((variant: BadgeVariant) => ({
      className: variant === "neutral" ? "border-input" : "border-current",
      variants: { outlined: true, variant },
    })),
  ],
  defaultVariants: { outlined: false, variant: "neutral" },
  variants: {
    outlined: { false: "", true: "" },
    variant: {
      ...TONES,
      primary: "bg-primary/10 text-primary",
    },
  },
});

export { badgeRecipe };
export type { BadgeRecipeProps, BadgeVariant };
