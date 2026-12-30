import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { EDGES, TONES } from "#src/parts/tone-parts.ts";
import { CLOSES } from "#src/parts/close-parts.ts";

/** The meaning of a banner, shown by its color and its icon: information, a success, a warning, a failure. */
type BannerVariant = "neutral" | "success" | "warning" | "destructive";

/** The shape of a banner: a box in the content, or a strip that spans its container from edge to edge. */
type BannerLayout = "box" | "strip";

/**
 * A part of a banner, named as Ark UI names a similar part where it has
 * one. `indicator` holds the icon of the variant, or your own icon;
 * `body` holds `words`, which wraps the `title` and the `message`, and
 * `action`, which holds your own buttons; `closeTrigger` is the close
 * button, and `icon` the cross inside it.
 */
type BannerPart =
  | "root"
  | "indicator"
  | "body"
  | "words"
  | "title"
  | "message"
  | "action"
  | "closeTrigger"
  | "icon";

/** The options of the banner recipe. */
interface BannerRecipeProps {
  /**
   * The meaning of the message, shown by its color and its icon.
   *
   * @default "neutral"
   */
  readonly variant?: BannerVariant | undefined;
  /**
   * The shape of the banner.
   *
   * @default "box"
   */
  readonly layout?: BannerLayout | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, a margin, a width, or a position in a grid.
   */
  readonly classNames?: SlotClasses<BannerPart> | undefined;
}

const VARIANTS = ["neutral", "success", "warning", "destructive"] as const;

/**
 * The classes of each part of a banner, an inline message in the flow of
 * the page: a block as wide as its container, 46 px tall on one line as
 * a box and 45 px as a strip. The root is a query container, and the
 * layout follows its own width: where its content has 448 px, the
 * actions sit at the end of the first line, in half of it at most, and
 * below the text where it has less. They are 8 px apart, and wrap. So a
 * banner has no width of its own in a row or a column that does not
 * stretch it. The close button is 32 px, and 44 px on touch screens
 * (`pointer: coarse`), in the color of the text.
 */
const bannerRecipe: SlotRecipe<BannerPart, BannerRecipeProps> = sva({
  base: {
    // The buttons are 8 px apart, and wrap. At the end of the line they
    // start from its end and leave the words half of it, and the margins
    // take back what a button of 32 px, or of 44 px on a coarse pointer,
    // is taller than the line.
    action:
      "flex shrink-0 flex-wrap gap-2 self-start @md:max-w-1/2 @md:justify-end @md:-my-1.5 pointer-coarse:@md:-my-3",
    // The action is 12 px under the words, or 16 px after them.
    body: "flex min-w-0 flex-col gap-3 @md:flex-row @md:gap-4",
    // Its margins take back what it is taller than the line, and half
    // of the room at the end: 8 px from the end of the banner, and 4 px
    // on a coarse pointer, where it fills the height of one line.
    closeTrigger: `${CLOSES} -my-1.5 -me-2 size-8 rounded-md pointer-coarse:-my-3 pointer-coarse:-ms-1 pointer-coarse:-me-3`,
    icon: "size-4",
    // 20 px, level with the first line, with a smaller icon in its middle.
    indicator: "grid size-5 shrink-0 place-items-center",
    message: "font-normal",
    // The sign, the words with the action, and the button that closes.
    root: "@container grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 py-3 text-sm",
    title: "font-semibold",
    // The message is 2 px under the title. A word longer than its line
    // breaks.
    words: "flex min-w-0 flex-col gap-0.5 wrap-break-word @md:flex-1",
  },
  compoundVariants: [
    ...VARIANTS.map((variant: BannerVariant) => ({
      classNames: { root: EDGES[variant] },
      variants: { layout: "box" as const, variant },
    })),
    // A neutral strip alone has a fill, which tells the band from the
    // page: an edge under it alone would read as a line of the page.
    {
      classNames: { root: "bg-muted" },
      variants: { layout: "strip", variant: "neutral" },
    },
  ],
  defaultVariants: { layout: "box", variant: "neutral" },
  slots: [
    "root",
    "indicator",
    "body",
    "words",
    "title",
    "message",
    "action",
    "closeTrigger",
    "icon",
  ],
  variants: {
    // The fill of a strip goes from edge to edge, with a line under it
    // that parts it from the page. Its content stands in the page's
    // column, as wide as `--banner-column`: the rest of the width is its
    // padding, 16 px at least.
    layout: {
      box: { root: "rounded-xl border px-4" },
      strip: {
        root: "border-b border-border px-[max(1rem,calc(50%-var(--banner-column,100%)/2+1rem))]",
      },
    },
    // The sign is in the color of the words, but on `neutral`, where it
    // is quieter than they are.
    variant: {
      destructive: { root: TONES.destructive },
      neutral: { indicator: "text-muted-foreground", root: TONES.neutral },
      success: { root: TONES.success },
      warning: { root: TONES.warning },
    },
  },
});

export { bannerRecipe };
export type { BannerLayout, BannerPart, BannerRecipeProps, BannerVariant };
