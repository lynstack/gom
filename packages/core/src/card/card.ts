import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

/**
 * What a card is: `plain`, a surface, or `field`, the border of the text
 * input it contains.
 */
type CardVariant = "plain" | "field";

/** The padding of a card around its content: none, 12 px or 16 px. */
type CardPadding = "none" | "sm" | "md";

/** The options of the card recipe. */
interface CardRecipeProps {
  /**
   * What the card is: a surface, or the border of a text input.
   *
   * @default "plain"
   */
  readonly variant?: CardVariant | undefined;
  /**
   * The padding around its content.
   *
   * @default "md"
   */
  readonly padding?: CardPadding | undefined;
  /** Classes for what the recipe does not set: its width, a margin, a position in a row or a grid, and the layout of its content. */
  readonly className?: string | undefined;
}

/**
 * The classes of a card, for a `<div>` or for another element styled as
 * one: a list item, a form, a section. It clips nothing, a word longer
 * than its line breaks, and in a row or a grid it may be narrower than
 * its longest word. With `variant: "field"` its border is a control's,
 * and the focus ring is rendered on it, as on a text field, while a
 * `<textarea>` or a `contenteditable` element inside it has focus: that
 * text input has no border and no outline of its own.
 */
const cardRecipe: Recipe<CardRecipeProps> = cva({
  base: "min-w-0 rounded-2xl border bg-card wrap-break-word text-card-foreground",
  defaultVariants: { padding: "md", variant: "plain" },
  variants: {
    padding: { md: "p-4", none: "", sm: "p-3" },
    variant: {
      // Each class is written whole, so that Tailwind finds it. A browser
      // shows the focus of what a person types in for the pointer too.
      field:
        "border-input has-[:is(textarea,[contenteditable]):focus-visible]:outline-2 has-[:is(textarea,[contenteditable]):focus-visible]:-outline-offset-1 has-[:is(textarea,[contenteditable]):focus-visible]:outline-ring",
      plain: "border-border",
    },
  },
});

export { cardRecipe };
export type { CardPadding, CardRecipeProps, CardVariant };
