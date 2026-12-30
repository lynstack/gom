import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

import { LOOKS, PRESSABLE, SQUARES } from "#src/parts/button-parts.ts";

/** The look of an icon button, which tells the user what its action is for. */
type IconButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "active"
  | "success"
  | "warning";

/** The side of an icon button's square: 28, 32, 36, 40 or 48 px, and at least 44 px on touch screens (`pointer: coarse`). */
type IconButtonSize = "xs" | "sm" | "compact" | "md" | "lg";

/** The options of the icon button recipe. */
interface IconButtonRecipeProps {
  /**
   * What the action is for.
   *
   * @default "ghost"
   */
  readonly variant?: IconButtonVariant | undefined;
  /**
   * The side of the square: 28, 32, 36, 40 or 48 px.
   *
   * @default "md"
   */
  readonly size?: IconButtonSize | undefined;
  /** Classes for what the recipe does not set: margin, grid placement. */
  readonly className?: string | undefined;
}

/**
 * The class names of an icon button, for a `<button>` that shows only
 * an icon and for an `<a>` that must look like one: a square that never
 * stretches, with the variants of a button. The element is styled as
 * disabled when it has the `disabled` attribute or
 * `aria-disabled="true"`. The caller supplies and sizes the icon: 14 px
 * in `xs`, 16 px in `sm` and `compact`, 20 px in `md` and `lg`.
 */
const iconButtonRecipe: Recipe<IconButtonRecipeProps> = cva({
  base: PRESSABLE,
  defaultVariants: { size: "md", variant: "ghost" },
  variants: {
    size: SQUARES,
    variant: LOOKS,
  },
});

export { iconButtonRecipe };
export type { IconButtonRecipeProps, IconButtonSize, IconButtonVariant };
