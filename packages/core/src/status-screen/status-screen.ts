import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * The meaning of a status screen, shown by the color of the circle
 * around its icon: a plain fact, something the user must do, a failure.
 */
type StatusScreenVariant = "neutral" | "primary" | "destructive";

/**
 * A part of a status screen, named as Ark UI names a similar part where
 * it has one. `indicator` is the circle that holds your own icon;
 * `title` is the heading of the page and `description` the text below
 * it; `action` holds your own buttons, and `body` the content your app
 * preserved for the user.
 */
type StatusScreenPart =
  "root" | "indicator" | "title" | "description" | "action" | "body";

/** The options of the status screen recipe. */
interface StatusScreenRecipeProps {
  /**
   * The meaning of the screen, shown by the color of the circle.
   *
   * @default "neutral"
   */
  readonly variant?: StatusScreenVariant | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, a position in a grid.
   */
  readonly classNames?: SlotClasses<StatusScreenPart> | undefined;
}

/** A recipe that takes what a status screen's takes, and gives each of its parts its classes. */
type StatusScreenRecipe = SlotRecipe<StatusScreenPart, StatusScreenRecipeProps>;

/**
 * The classes of each part of a status screen, which replaces the
 * content of a page: a centered column, 576 px wide at most, with 64 px
 * of padding above and below and 16 px at each side. In a flex column
 * that gives it the remaining space, it grows to that space and centers
 * itself in it. It fades in over 200 ms. The title is focusable by
 * script only, and shows the focus ring when focus arrived from the
 * keyboard.
 */
const statusScreenRecipe: StatusScreenRecipe = sva({
  base: {
    // 24 px under the words, 8 px apart, in the middle. They wrap.
    action: "mt-6 flex w-full flex-wrap justify-center gap-2",
    // 24 px under the actions, as wide as the screen, from the start.
    body: "mt-6 w-full text-start",
    // 8 px under the title, 448 px wide at most.
    description: "mt-2 max-w-md text-sm text-pretty text-muted-foreground",
    // A circle of 48 px. Its edge is transparent, so that forced colors,
    // which drops a fill, draws the circle by it.
    indicator:
      "grid size-12 shrink-0 place-items-center rounded-full border border-transparent",
    root: "mx-auto flex w-full max-w-xl grow animate-status-screen-in flex-col items-center justify-center px-4 py-16 text-center",
    // 16 px under the circle, in lines of even length. A word longer
    // than its line breaks.
    title:
      "mt-4 max-w-full rounded-sm text-xl/7 font-semibold text-balance wrap-break-word focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  },
  defaultVariants: { variant: "neutral" },
  slots: ["root", "indicator", "title", "description", "action", "body"],
  variants: {
    variant: {
      destructive: { indicator: "bg-destructive/10 text-destructive" },
      neutral: { indicator: "bg-muted text-muted-foreground" },
      primary: { indicator: "bg-primary/10 text-primary" },
    },
  },
});

export { statusScreenRecipe };
export type { StatusScreenPart, StatusScreenRecipeProps, StatusScreenVariant };
