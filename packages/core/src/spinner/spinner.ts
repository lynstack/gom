import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

/**
 * The width and height of a spinner, which match the icon it replaces:
 * 14 px for `sm`, in a badge; 16 px for `md`, in a button and next to a
 * line of text; 20 px for `lg`, in an icon button of size `md` or `lg`
 * and in a banner.
 */
type SpinnerSize = "sm" | "md" | "lg";

/** The square of a spinner of each size: 14, 16 and 20 px. */
const SQUARES = {
  lg: "size-5",
  md: "size-4",
  sm: "size-3.5",
} as const satisfies Record<SpinnerSize, string>;

/** The options of the spinner recipe. */
interface SpinnerRecipeProps {
  /**
   * The width and height of the spinner.
   *
   * @default "md"
   */
  readonly size?: SpinnerSize | undefined;
  /** Classes for what the recipe does not set: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/**
 * The classes of a spinner, for the `<svg>` that renders its ring: a
 * square that never shrinks in a row, and rotates once every 800 ms for
 * as long as it is shown. It sets no color: the ring is rendered in the
 * color of the text around it. With reduced motion the stylesheet ends
 * the animation at once, and the ring is static.
 */
const spinnerRecipe: Recipe<SpinnerRecipeProps> = cva({
  base: "shrink-0 animate-spinner",
  defaultVariants: { size: "md" },
  variants: { size: SQUARES },
});

export { spinnerRecipe };
export type { SpinnerRecipeProps, SpinnerSize };
