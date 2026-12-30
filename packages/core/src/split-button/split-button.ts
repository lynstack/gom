import {
  CHANGES,
  EDGELESS,
  LOOKS,
  MEASURES,
  PRESSABLE,
  WORDS,
} from "#src/parts/button-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a split button. `root` is the row of the two buttons,
 * `actionTrigger` the button of the main action, `trigger` the button
 * that opens the other actions, and `indicator` the arrow in it.
 */
type SplitButtonPart = "actionTrigger" | "indicator" | "root" | "trigger";

/** The look of a split button, which tells the user what its action is for. */
type SplitButtonVariant = "outline" | "primary" | "secondary";

/** The minimum height of a split button: 32, 36 or 40 px, and at least 44 px on touch screens (`pointer: coarse`). */
type SplitButtonSize = "compact" | "md" | "sm";

/** The options of the split button recipe. */
interface SplitButtonRecipeProps {
  /**
   * What the main action is for.
   *
   * @default "secondary"
   */
  readonly variant?: SplitButtonVariant | undefined;
  /**
   * The minimum height: 32, 36 or 40 px.
   *
   * @default "md"
   */
  readonly size?: SplitButtonSize | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<SplitButtonPart> | undefined;
}

/** The recipe of a split button: its options, to the class names of each part. */
type SplitButtonRecipe = SlotRecipe<SplitButtonPart, SplitButtonRecipeProps>;

/**
 * The class names of each part of a split button: two buttons that read
 * as one, with the outer corners of a button of that size and square
 * corners where they meet. Each is hovered, focused and pressed alone.
 * The second looks hovered while it is `aria-expanded`.
 */
const splitButtonRecipe: SplitButtonRecipe = sva({
  base: {
    // Above the other button on focus, which would cover its ring.
    actionTrigger: `${PRESSABLE} ${WORDS} min-w-0 grow focus-visible:z-1`,
    indicator: "shrink-0",
    root: "isolate inline-flex",
    // As tall as the words beside it, however many lines they take.
    trigger: `${EDGELESS} ${CHANGES} shrink-0`,
  },
  defaultVariants: { size: "md", variant: "secondary" },
  slots: ["root", "actionTrigger", "trigger", "indicator"],
  variants: {
    size: {
      compact: {
        actionTrigger: `${MEASURES.compact} rounded-s-md`,
        indicator: "size-4",
        trigger: "w-9 rounded-e-md",
      },
      md: {
        actionTrigger: `${MEASURES.md} rounded-s-lg`,
        indicator: "size-5",
        trigger: "w-10 rounded-e-lg",
      },
      sm: {
        actionTrigger: `${MEASURES.sm} rounded-s-md`,
        indicator: "size-4",
        trigger: "w-8 rounded-e-md",
      },
    },
    variant: {
      // The two share one line: the end edge of the first.
      outline: {
        actionTrigger: LOOKS.outline,
        trigger: `${LOOKS.outline} border-y border-e aria-expanded:bg-accent aria-expanded:text-accent-foreground`,
      },
      // The page shows between two fills, which needs no color of its own.
      primary: {
        actionTrigger: LOOKS.primary,
        root: "gap-px",
        trigger: `${LOOKS.primary} border aria-expanded:bg-primary/90`,
      },
      secondary: {
        actionTrigger: LOOKS.secondary,
        root: "gap-px",
        trigger: `${LOOKS.secondary} border aria-expanded:bg-accent aria-expanded:text-accent-foreground`,
      },
    },
  },
});

export { splitButtonRecipe };
export type {
  SplitButtonPart,
  SplitButtonRecipeProps,
  SplitButtonSize,
  SplitButtonVariant,
};
