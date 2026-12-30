/**
 * The colors that a badge and a banner share: the look of each variant
 * that says what something means, whatever its shape.
 */

/** The fill and the words of each variant. The tint is measured over the page, a card and a popover. */
const TONES = {
  destructive: "bg-destructive/10 text-destructive",
  neutral: "text-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
} as const;

/**
 * The edge of each variant where nothing asks for one that is seen.
 * `neutral`, which has no fill, alone shows it. The others keep one,
 * transparent, so that forced colors, which drops a fill, draws every
 * one by its edge.
 */
const EDGES = {
  destructive: "border-transparent",
  neutral: "border-border",
  success: "border-transparent",
  warning: "border-transparent",
} as const;

export { EDGES, TONES };
