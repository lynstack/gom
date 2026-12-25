/**
 * The colors that a badge and a banner share: the look of each variant
 * that says what something means, whatever its shape.
 */

/**
 * The look of each variant that both have. `neutral` alone shows its
 * edge. The others keep one, transparent, so that forced colors, which
 * drops a fill, draws every one by its edge. The tint is measured over
 * the page, a card and a popover.
 */
const TONES = {
  destructive: "border-transparent bg-destructive/10 text-destructive",
  neutral: "border-border text-foreground",
  success: "border-transparent bg-success text-success-foreground",
  warning: "border-transparent bg-warning text-warning-foreground",
} as const;

export { TONES };
