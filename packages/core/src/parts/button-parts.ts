/**
 * The classes that a button and an icon button share: what makes an
 * element a control that is pressed, and the look of each variant that
 * both have. The measures of a button, those of one that shows an icon
 * alone and the weight of a button's words are here too, for a recipe
 * that is a button of another kind, and for a part of another recipe
 * that is a button and moves as well.
 */

/**
 * What changes over time on a control that is pressed: its colors over
 * 150 ms, and how it gives under a press over 120 ms.
 */
const CHANGES =
  "[transition:color_150ms,background-color_150ms,border-color_150ms,scale_120ms_ease-out]";

/**
 * A control that is pressed, but for its edge and for what changes over
 * time: its focus ring, how it gives under a press and how it shows as
 * disabled, for the attribute and for `aria-disabled="true"`. It is
 * 44 px wide at least on a coarse pointer. A part that shares an edge
 * with the one beside it takes it with the edges that are its own.
 */
const EDGELESS =
  "inline-flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-safe:not-aria-disabled:active:scale-97 pointer-coarse:min-w-11";

/**
 * A control that is pressed, with its edge, but for what changes over
 * time. A part that moves as well takes it with a transition of its own.
 */
const PRESSED: string = [EDGELESS, "border"].join(" ");

/** A control that is pressed: its colors change over 150 ms, and it gives under a press over 120 ms. */
const PRESSABLE: string = [PRESSED, CHANGES].join(" ");

/** The words of a button: in the middle, at weight 500. */
const WORDS = "text-center font-medium";

/**
 * The measures of a button of each size but for its corners: 28, 32, 36,
 * 40 or 48 px at least, and 44 px at least on a coarse pointer. A part
 * that is joined to the one beside it takes them with the corners that
 * are its own.
 */
const MEASURES = {
  compact: "min-h-9 gap-1.5 px-3 py-1.5 text-sm pointer-coarse:min-h-11",
  lg: "min-h-12 gap-2 px-5 py-2.5 text-base",
  md: "min-h-10 gap-2 px-4 py-2 text-sm pointer-coarse:min-h-11",
  sm: "min-h-8 gap-1.5 px-3 py-1 text-sm pointer-coarse:min-h-11",
  xs: "min-h-7 gap-1 px-2 py-1 text-xs/4.5 pointer-coarse:min-h-11",
} as const;

/** The measures of a button of each size, with its corners. */
const SIZES: Readonly<Record<keyof typeof MEASURES, string>> = {
  compact: `${MEASURES.compact} rounded-md`,
  lg: `${MEASURES.lg} rounded-xl`,
  md: `${MEASURES.md} rounded-lg`,
  sm: `${MEASURES.sm} rounded-md`,
  xs: `${MEASURES.xs} rounded-sm`,
};

/**
 * The measures of a button that shows an icon alone, of each size: a
 * square of 28, 32, 36, 40 or 48 px that never stretches, and 44 px at
 * least each way on a coarse pointer.
 */
const SQUARES = {
  compact: "size-9 shrink-0 rounded-md pointer-coarse:size-11",
  lg: "size-12 shrink-0 rounded-xl",
  md: "size-10 shrink-0 rounded-lg pointer-coarse:size-11",
  sm: "size-8 shrink-0 rounded-md pointer-coarse:size-11",
  xs: "size-7 shrink-0 rounded-sm pointer-coarse:size-11",
} as const;

/**
 * The look of each variant, at rest and hovered. Each has an edge,
 * transparent on all but `outline`, so that forced colors draws every
 * one as a button.
 */
const LOOKS = {
  // The tint of a selected item, and a step more of it when hovered.
  active: "border-transparent bg-primary/10 text-primary hover:bg-primary/15",
  destructive:
    "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
  ghost:
    "border-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground",
  outline:
    "border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground",
  primary:
    "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
  secondary:
    "border-transparent bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground",
  success:
    "border-transparent bg-success text-success-foreground hover:bg-success/80",
  warning:
    "border-transparent bg-warning text-warning-foreground hover:bg-warning/80",
} as const;

export {
  CHANGES,
  EDGELESS,
  LOOKS,
  MEASURES,
  PRESSABLE,
  PRESSED,
  SIZES,
  SQUARES,
  WORDS,
};
