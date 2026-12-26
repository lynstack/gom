import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

/** What a skeleton is a placeholder for: a line of text, a block or a control, or anything round. */
type SkeletonShape = "line" | "box" | "pill";

/**
 * The size of the control that a box or a pill is a placeholder for: a
 * minimum height of 32, 40 or 48 px, and at least 44 px on touch screens
 * (`pointer: coarse`). `none` is for a placeholder of no control: the
 * caller sets its height.
 */
type SkeletonSize = "none" | "sm" | "md" | "lg";

/** The options of a line: it is as tall as the line height of the surrounding text, so it takes no size. */
interface LineRecipeProps {
  /**
   * What the skeleton is a placeholder for.
   *
   * @default "line"
   */
  readonly shape?: "line" | undefined;
  readonly size?: "none" | undefined;
  /** Classes for what the recipe does not set: its width, a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/** The options of a box or a pill: with a `size` it is as tall as a control, and with none the caller's classes set its height. */
interface BlockRecipeProps {
  readonly shape: "box" | "pill";
  /**
   * The size of the control it is a placeholder for. With `none`, the
   * caller's classes set the height.
   *
   * @default "none"
   */
  readonly size?: SkeletonSize | undefined;
  /** Classes for what the recipe does not set: its width, its height when it has no `size`, a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/** The options of the skeleton recipe. */
type SkeletonRecipeProps = LineRecipeProps | BlockRecipeProps;

/** The edge of a box and of a pill, which forced colors alone draws, since it drops a fill. */
const EDGE = "border border-transparent";

/**
 * The classes of a skeleton, for a `<span>` that is a placeholder for
 * content that is loading. It pulses between full and half opacity, once
 * every 2 s, for as long as it is shown, and the stylesheet ends that
 * animation at once with reduced motion. A line is as tall as the line
 * height of its text, and renders a bar, 60% of that height, in its
 * middle. A box and a pill have no width of their own, and no height
 * without a `size`.
 */
const skeletonRecipe: Recipe<SkeletonRecipeProps> = cva({
  base: "block animate-skeleton bg-accent",
  // A corner follows both what the skeleton stands for and the size of
  // the control it stands for, so it is set here alone.
  compoundVariants: [
    { className: "rounded-lg", variants: { shape: "box", size: "none" } },
    { className: "rounded-md", variants: { shape: "box", size: "sm" } },
    { className: "rounded-lg", variants: { shape: "box", size: "md" } },
    { className: "rounded-xl", variants: { shape: "box", size: "lg" } },
    { className: "rounded-full", variants: { shape: "pill", size: "none" } },
    { className: "rounded-full", variants: { shape: "pill", size: "sm" } },
    { className: "rounded-full", variants: { shape: "pill", size: "md" } },
    { className: "rounded-full", variants: { shape: "pill", size: "lg" } },
  ],
  defaultVariants: { shape: "line", size: "none" },
  variants: {
    shape: {
      box: EDGE,
      // Cut to its bar, with a corner of 6 px. An edge would be cut with
      // it, so forced colors fills the bar in the color of text.
      line: "h-lh [clip-path:inset(20%_0_round_var(--radius-sm))] forced-colors:bg-[CanvasText]",
      pill: EDGE,
    },
    size: {
      lg: "min-h-12",
      md: "min-h-10 pointer-coarse:min-h-11",
      none: "",
      sm: "min-h-8 pointer-coarse:min-h-11",
    },
  },
});

export { skeletonRecipe };
export type { SkeletonRecipeProps, SkeletonShape, SkeletonSize };
