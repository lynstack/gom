import { HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a slider, under the name Ark UI gives it where it has one.
 * `root` is the column; `text` is its first line, with the `label` and
 * the `valueText`; `helperText` is the description. `control` holds what
 * is drawn, the `track` with its filled `range`, and the `rail` that
 * carries the `thumb`, and over them `hiddenInput`, the native input,
 * which takes the pointer and the keys and is not visible.
 */
type SliderPart =
  | "root"
  | "text"
  | "label"
  | "valueText"
  | "helperText"
  | "control"
  | "track"
  | "range"
  | "rail"
  | "thumb"
  | "hiddenInput";

/** The options of the slider recipe. */
interface SliderRecipeProps {
  /**
   * Hides the label visually: it stays available to screen readers, and
   * the value stays at the end of its line.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<SliderPart> | undefined;
}

/**
 * The native input, over the whole control. Its own thumb is as wide as
 * the one drawn and as tall as the control, so that a press lands where
 * the eye sees the thumb.
 */
const NATIVE = [
  "absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0",
  "[&::-webkit-slider-runnable-track]:h-full",
  "[&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none pointer-coarse:[&::-webkit-slider-thumb]:w-6",
  "[&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:border-0 pointer-coarse:[&::-moz-range-thumb]:w-6",
].join(" ");

/**
 * The class names of each part of a slider: its label and its value on
 * one line, its description, and a track with a thumb, drawn under a
 * native `<input type="range">`. The caller places the value: `range` and
 * `rail` each take a `translate` of what is left to the end, `-40%` at
 * 60%. So a change moves the two, and lays nothing out again.
 */
const sliderRecipe: SlotRecipe<SliderPart, SliderRecipeProps> = sva({
  base: {
    // The mark that the thumb reads the input's state from.
    control:
      "group relative flex h-6 items-center has-disabled:pointer-events-none pointer-coarse:h-11",
    helperText: WORDS.helperText,
    hiddenInput: NATIVE,
    // From the thumb's width to the end, with the thumb at its end: it
    // moves by its own width, and never past either end of the track.
    rail: "pointer-events-none absolute inset-y-0 start-5 end-0 flex items-center justify-end pointer-coarse:start-6",
    range:
      "block size-full rounded-full bg-primary forced-colors:bg-[Highlight]",
    root: WORDS.root,
    text: "flex items-baseline justify-between gap-3",
    // It grows by the control's own `:active`: Safari does not draw again
    // what depends on `:has(:active)` of a range input.
    thumb:
      "size-5 shrink-0 rounded-full border-2 border-primary bg-card [transition:background-color_150ms,scale_120ms_ease-out] group-hover:bg-accent group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-2 group-has-focus-visible:outline-ring motion-safe:group-active:scale-120 pointer-coarse:size-6",
    track:
      "h-1.5 w-full overflow-hidden rounded-full bg-border forced-colors:outline-1",
    valueText: "ms-auto shrink-0 tabular-nums",
  },
  defaultVariants: { labelHidden: false },
  slots: [
    "root",
    "text",
    "label",
    "valueText",
    "helperText",
    "control",
    "track",
    "range",
    "rail",
    "thumb",
    "hiddenInput",
  ],
  variants: {
    labelHidden: {
      false: { label: `min-w-0 ${WORDS.label}` },
      true: { label: HIDDEN_LABEL.label },
    },
  },
});

export { sliderRecipe };
export type { SliderPart, SliderRecipeProps };
