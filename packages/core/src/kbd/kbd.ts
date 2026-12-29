import type { Recipe } from "@lynstack/class-recipe";
import { cva } from "@lynstack/class-recipe";

/** The options of the recipe of a key, and of the recipe of a group of keys. */
interface KbdRecipeProps {
  /** Classes for what the recipe does not set: a margin, or a position in a row or a grid. */
  readonly className?: string | undefined;
}

/**
 * The classes of a key of the keyboard, for a `<kbd>`: 20 px tall, and as
 * wide at least, with a thicker edge under it, as a key that stands up.
 * In a tooltip, whose fill is the page's text, it is a flat tint in the
 * tooltip's colors, and as tall as its line, 18 px, so that a tooltip is
 * as tall with a key as without. Its edge there is transparent, so that
 * forced colors, which drops the fill, draws the key.
 */
const kbdRecipe: Recipe<KbdRecipeProps> = cva({
  base: "inline-flex h-5 min-w-5 items-center justify-center rounded-sm border-x border-t border-b-2 border-border bg-card px-1 font-sans text-xs/none font-medium whitespace-nowrap text-foreground in-[[role=tooltip]]:h-4.5 in-[[role=tooltip]]:min-w-4.5 in-[[role=tooltip]]:border-b in-[[role=tooltip]]:border-transparent in-[[role=tooltip]]:bg-background/20 in-[[role=tooltip]]:text-background",
  variants: {},
});

/** The classes of the keys of one shortcut, 4 px apart, which no line breaks between. */
const kbdGroupRecipe: Recipe<KbdRecipeProps> = cva({
  base: "inline-flex items-center gap-1",
  variants: {},
});

export { kbdGroupRecipe, kbdRecipe };
export type { KbdRecipeProps };
