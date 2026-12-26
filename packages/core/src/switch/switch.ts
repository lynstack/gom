import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { CHOICE } from "#src/parts/choice-parts.ts";
import { WORDS } from "#src/parts/field-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a switch, under the name Ark UI gives it where it has one.
 * `root` is the row, a `<label>`; `text` holds the `label` and
 * `helperText`, the description; `hiddenInput` is the native checkbox,
 * which is visually hidden; `control`, the track, holds the `thumb`.
 */
type SwitchPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "hiddenInput"
  | "control"
  | "thumb";

/** The options of the switch recipe. */
interface SwitchRecipeProps {
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<SwitchPart> | undefined;
}

/**
 * The class names of each part of a switch: a `<label>` that holds the
 * label and the description, a native
 * `<input type="checkbox" role="switch">`, and the track with its thumb.
 * They style the switch from the input's own state, so the recipe has no
 * variant: the switch is styled as on when the input is checked, as
 * focused when the input has keyboard focus, and as disabled when the
 * input has the `disabled` attribute or `aria-disabled="true"`.
 */
const switchRecipe: SlotRecipe<SwitchPart, SwitchRecipeProps> = sva({
  base: {
    // The edge stays when on, transparent, for forced colors. A busy
    // switch does not give: its row takes no pointer, but Firefox
    // presses the row with Space held on its input.
    control:
      "inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-input bg-card p-0.75 [transition:background-color_150ms,border-color_150ms,scale_120ms_ease-out] group-hover:group-not-has-checked:bg-accent group-has-checked:border-transparent group-has-checked:bg-primary group-hover:group-has-checked:bg-primary/90 group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-2 group-has-focus-visible:outline-ring motion-safe:group-not-has-aria-disabled:group-active:scale-97",
    helperText: WORDS.helperText,
    hiddenInput: CHOICE.input,
    label: WORDS.label,
    // `relative`, so that the hidden input stays in its row: a page
    // scrolls to what takes the focus.
    root: "group relative flex cursor-pointer items-start justify-between gap-3 text-sm has-disabled:pointer-events-none has-disabled:opacity-50 has-aria-disabled:pointer-events-none has-aria-disabled:opacity-50 pointer-coarse:py-2.5",
    // The padding puts the first line of the label level with the track.
    text: `${CHOICE.content} py-0.5`,
    // All edge, so that forced colors, which drops a fill, still draws it.
    thumb:
      "size-4 rounded-full border-8 border-transparent bg-muted-foreground [transition:translate_150ms_ease-out,background-color_150ms] group-has-checked:bg-primary-foreground group-has-checked:translate-x-5 rtl:group-has-checked:-translate-x-5",
  },
  slots: [
    "root",
    "text",
    "label",
    "helperText",
    "hiddenInput",
    "control",
    "thumb",
  ],
  variants: {},
});

export { switchRecipe };
export type { SwitchPart, SwitchRecipeProps };
