import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a progress bar, under the name Ark UI gives it where it has
 * one: `root` is the whole bar, the work there is to do, and `range`
 * fills what is done. `progress` is the browser's own `<progress>`, which
 * a screen reader meets and the eye does not.
 */
type ProgressBarPart = "root" | "range" | "progress";

/** The color of what is done: `primary` while the work goes on, `neutral` while it is held. */
type ProgressBarVariant = "primary" | "neutral";

/** The options of the progress bar recipe. */
interface ProgressBarRecipeProps {
  /**
   * The color of what is done: `primary` while the work goes on,
   * `neutral` while it is held, such as a paused upload.
   *
   * @default "primary"
   */
  readonly variant?: ProgressBarVariant | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<ProgressBarPart> | undefined;
}

/** A recipe that takes what a progress bar's takes, and gives each of its parts its classes. */
type ProgressBarRecipe = SlotRecipe<ProgressBarPart, ProgressBarRecipeProps>;

/**
 * The class names of each part of a progress bar: a bar 6 px tall, and
 * what fills it, which is as wide as the bar and stands before its start
 * by what is left to do. The caller sets that, as `translate`: at 62%,
 * `-38%`. So a change of it moves the fill, and lays nothing out again.
 */
const progressBarRecipe: ProgressBarRecipe = sva({
  base: {
    // As large as the bar, so that a finger that explores the screen
    // with a screen reader finds it.
    progress: "absolute inset-0 size-full opacity-0",
    range:
      "size-full rounded-full [transition:translate_200ms_ease-out,background-color_150ms] forced-colors:bg-[CanvasText]",
    root: "relative h-1.5 overflow-hidden rounded-full bg-border forced-colors:outline-1",
  },
  defaultVariants: { variant: "primary" },
  slots: ["root", "range", "progress"],
  variants: {
    variant: {
      neutral: { range: "bg-muted-foreground" },
      primary: { range: "bg-primary" },
    },
  },
});

export { progressBarRecipe };
export type { ProgressBarPart, ProgressBarRecipeProps, ProgressBarVariant };
