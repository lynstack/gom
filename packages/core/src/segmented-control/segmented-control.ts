import { DIMMED, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a segmented control, under the name Ark UI gives it. `root`
 * is the group; `text` holds its `label`; `list` is the track, which
 * holds each `item`, a segment. A segment holds its `itemHiddenInput`,
 * the native radio button, and its `itemText`, its label, to which the
 * recipe gives no class.
 */
type SegmentedControlPart =
  "root" | "text" | "label" | "list" | "item" | "itemHiddenInput" | "itemText";

/** The height of a segmented control: 32, 36 or 40 px. On touch screens (`pointer: coarse`) each segment is at least 44 px tall. */
type SegmentedControlSize = "sm" | "compact" | "md";

/** The look of a segmented control: a track with an edge and a selected segment in a tint of `primary`, or a gray track and a selected segment raised from it. */
type SegmentedControlVariant = "outline" | "muted";

/** The options of the segmented control recipe. */
interface SegmentedControlRecipeProps {
  /**
   * The height of the control: 32, 36 or 40 px. `compact`, 36 px, is for
   * a toolbar, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: SegmentedControlSize | undefined;
  /**
   * The look of the control: `outline`, a track with the edge of a
   * control, or `muted`, a gray track with no edge.
   *
   * @default "outline"
   */
  readonly variant?: SegmentedControlVariant | undefined;
  /**
   * Hides the label visually: only screen readers reach it, and it
   * takes no space.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, placement in a row.
   */
  readonly classNames?: SlotClasses<SegmentedControlPart> | undefined;
}

/** A recipe that takes what a segmented control's takes, and gives each of its parts its classes. */
type SegmentedControlRecipe = SlotRecipe<
  SegmentedControlPart,
  SegmentedControlRecipeProps
>;

/**
 * The class names of each part of a segmented control: a `<fieldset>`
 * that holds its label and a track of segments, each a `<label>` around
 * a native `<input type="radio">`. The classes read the state of each
 * input, so the recipe takes no variant for it: a segment is styled as
 * selected when its input is checked and as disabled when it is
 * `disabled`, and the track shows the focus ring when an input has
 * keyboard focus. The control is styled as disabled by the root's own
 * `disabled`.
 */
const segmentedControlRecipe: SegmentedControlRecipe = sva({
  base: {
    // A `<label>`, all of which takes the press. It shares the row by
    // the length of its words, and is never narrower than its longest
    // word: in a row that is short its words go on in a second line.
    // The outline is the edge of the segment that holds.
    item: "relative flex flex-auto cursor-pointer items-center justify-center rounded-sm text-center font-medium text-muted-foreground [transition:color_150ms,background-color_150ms] not-has-checked:hover:text-foreground has-checked:outline-1 has-checked:-outline-offset-1 has-disabled:pointer-events-none has-disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11",
    // Hidden from the eye, and still what takes the focus and the keys.
    itemHiddenInput: "sr-only",
    // The track: the edge of a control, and the ring, since the focus
    // is on the segment that holds. Disabled as a whole, its edge is
    // dimmed as its segments are. A row whose words do not fit, each on
    // a line of its own, scrolls sideways in it, with no bar drawn:
    // `scrollbar-width` came to Safari in 18.2, and the pseudo-element
    // hides the bar in a WebKit before it.
    list: "flex gap-0.5 overflow-x-auto border [scrollbar-width:none] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring [&::-webkit-scrollbar]:hidden",
    // As wide as its words need, and never wider than its place: a
    // fieldset is never narrower than its content unless told so.
    root: "inline-flex max-w-full min-w-0 flex-col gap-1.5 text-sm",
  },
  defaultVariants: { labelHidden: false, size: "md", variant: "outline" },
  slots: [
    "root",
    "text",
    "label",
    "list",
    "item",
    "itemHiddenInput",
    "itemText",
  ],
  variants: {
    labelHidden: {
      false: { label: `${WORDS.label} ${DIMMED}`, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
    // The corner of a segment is the track's less the gap between them.
    // At `sm` its words are those of an `xs` button.
    size: {
      compact: {
        item: "min-h-7.5 gap-1.5 px-3 py-1.25",
        list: "rounded-md p-0.5",
      },
      md: {
        item: "min-h-8 gap-2 px-3 py-1.5",
        list: "rounded-lg p-0.75",
      },
      sm: {
        item: "min-h-7 gap-1.5 px-2.5 py-1 text-xs/4.5",
        list: "rounded-md p-px",
      },
    },
    // What tells the segment that holds: its tint and the color of its
    // words, or its fill, raised from the track by a faint edge and a
    // shadow. An edge that is transparent is one that forced colors alone
    // draws.
    variant: {
      muted: {
        item: "has-checked:bg-card has-checked:text-foreground has-checked:shadow-raised has-checked:outline-border",
        list: "border-transparent bg-muted",
      },
      outline: {
        item: "has-checked:bg-primary/10 has-checked:text-primary has-checked:outline-transparent",
        list: "border-input bg-card in-disabled:border-input/50",
      },
    },
  },
});

export { segmentedControlRecipe };
export type {
  SegmentedControlPart,
  SegmentedControlRecipeProps,
  SegmentedControlSize,
  SegmentedControlVariant,
};
