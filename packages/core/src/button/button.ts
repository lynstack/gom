import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

import { LOOKS, PRESSABLE, SIZES, WORDS } from "#src/parts/button-parts.ts";

/** The look of a button, which tells the user what its action is for. */
type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "destructive-ghost"
  | "destructive-outline"
  | "link"
  | "active"
  | "success"
  | "warning";

/** A button's minimum height: 28, 32, 36, 40 or 48 px, and at least 44 px on touch screens (`pointer: coarse`). */
type ButtonSize = "xs" | "sm" | "compact" | "md" | "lg";

/** The options of the button recipe. */
interface ButtonRecipeProps {
  /**
   * What the action is for.
   *
   * @default "secondary"
   */
  readonly variant?: ButtonVariant | undefined;
  /**
   * The minimum height: 28, 32, 36, 40 or 48 px. `compact`, 36 px, is
   * for a row of buttons in a page's header, beside fields and chips.
   *
   * @default "md"
   */
  readonly size?: ButtonSize | undefined;
  /** Classes for what the recipe does not set: margin, width, grid placement. */
  readonly className?: string | undefined;
}

/**
 * The class names of a button, for a `<button>` and for an `<a>` that
 * must look like one. The element is styled as disabled when it has the
 * `disabled` attribute or `aria-disabled="true"`.
 */
const buttonRecipe: Recipe<ButtonRecipeProps> = cva({
  base: `${PRESSABLE} ${WORDS}`,
  defaultVariants: { size: "md", variant: "secondary" },
  variants: {
    size: SIZES,
    variant: {
      ...LOOKS,
      // The tint under its words is the one a destructive item of a menu
      // takes, measured with it.
      "destructive-ghost":
        "border-transparent text-destructive hover:bg-destructive/10",
      "destructive-outline":
        "border-destructive bg-card text-destructive hover:bg-destructive hover:text-destructive-foreground",
      link: "border-transparent text-primary hover:bg-primary/10",
    },
  },
});

export { buttonRecipe };
export type { ButtonRecipeProps, ButtonSize, ButtonVariant };
