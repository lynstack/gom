import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

import { PRESSABLE, SIZES, SQUARES, WORDS } from "#src/parts/button-parts.ts";

/** A toggle button's minimum height: 28, 32, 36 or 40 px, and at least 44 px on touch screens (`pointer: coarse`). */
type ToggleButtonSize = "xs" | "sm" | "compact" | "md";

/** The options of the toggle button recipe. */
interface ToggleButtonRecipeProps {
  /**
   * The minimum height: 28, 32, 36 or 40 px.
   *
   * @default "md"
   */
  readonly size?: ToggleButtonSize | undefined;
  /**
   * The button shows only an icon: it is a square that never stretches.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /** Classes for what the recipe does not set: margin, grid placement. */
  readonly className?: string | undefined;
}

/**
 * The class names of a toggle button, for a `<button>` with
 * `aria-pressed`. They read that attribute, so the recipe has no variant
 * for the pressed state: off, the button looks like a ghost button; on,
 * it has the tint of a selected item, and does not change on hover.
 * Forced-colors mode drops that tint, so a pressed button is filled
 * there with the system's selection color. It takes the system's colors
 * itself there: left to the browser, a word has a plate behind it in the
 * color of the word. The element is styled as disabled when it has the
 * `disabled` attribute or `aria-disabled="true"`.
 */
const toggleButtonRecipe: Recipe<ToggleButtonRecipeProps> = cva({
  base: `${PRESSABLE} ${WORDS} border-transparent text-muted-foreground not-aria-pressed:hover:bg-accent not-aria-pressed:hover:text-accent-foreground aria-pressed:bg-primary/10 aria-pressed:text-primary forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:outline-[Highlight] forced-colors:aria-pressed:forced-color-adjust-none`,
  // The measures depend on both: a button with its word has those of a
  // button, and one that shows an icon alone is a square.
  compoundVariants: [
    { className: SIZES.xs, variants: { labelHidden: false, size: "xs" } },
    { className: SIZES.sm, variants: { labelHidden: false, size: "sm" } },
    {
      className: SIZES.compact,
      variants: { labelHidden: false, size: "compact" },
    },
    { className: SIZES.md, variants: { labelHidden: false, size: "md" } },
    { className: SQUARES.xs, variants: { labelHidden: true, size: "xs" } },
    { className: SQUARES.sm, variants: { labelHidden: true, size: "sm" } },
    {
      className: SQUARES.compact,
      variants: { labelHidden: true, size: "compact" },
    },
    { className: SQUARES.md, variants: { labelHidden: true, size: "md" } },
  ],
  defaultVariants: { labelHidden: false, size: "md" },
  variants: {
    labelHidden: { false: "", true: "" },
    size: { compact: "", md: "", sm: "", xs: "" },
  },
});

export { toggleButtonRecipe };
export type { ToggleButtonRecipeProps, ToggleButtonSize };
