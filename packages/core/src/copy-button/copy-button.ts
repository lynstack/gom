import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a copy button. `content` stands in the `<button>`, and holds
 * an `indicator`, as Ark UI names it, for each thing the button may show:
 * what it does, that it copied, that it could not.
 */
type CopyButtonPart = "content" | "indicator";

/** The size of a copy button: that of a button, or of an icon button. */
type CopyButtonSize = "xs" | "sm" | "compact" | "md" | "lg";

/** The options of the copy button recipe. */
interface CopyButtonRecipeProps {
  /**
   * The size of the button that holds the parts, which the size of the
   * icon follows.
   *
   * @default "md"
   */
  readonly size?: CopyButtonSize | undefined;
  /**
   * Whether the button shows its icon alone.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /** Classes added to a part, for what the recipe does not set. */
  readonly classNames?: SlotClasses<CopyButtonPart> | undefined;
}

/** A recipe that takes what a copy button's takes, and gives each of its parts its classes. */
type CopyButtonRecipe = SlotRecipe<CopyButtonPart, CopyButtonRecipeProps>;

/**
 * The class names of what stands in a copy button. The `<button>` itself
 * wears `buttonRecipe`, or `iconButtonRecipe` where it shows its icon
 * alone. Its indicators stand one over the other, so that the button is
 * as wide as the widest, whichever shows: one with `data-hidden` keeps
 * its room and is not seen.
 */
const copyButtonRecipe: CopyButtonRecipe = sva({
  base: {
    content: "grid gap-[inherit]",
    indicator:
      "col-start-1 row-start-1 inline-flex items-center justify-center gap-[inherit] *:shrink-0 data-hidden:invisible",
  },
  compoundVariants: [
    {
      classNames: { indicator: "*:size-5" },
      variants: { labelHidden: true, size: ["md", "lg"] },
    },
    {
      classNames: { indicator: "*:size-4" },
      variants: { labelHidden: true, size: ["sm", "compact"] },
    },
    {
      classNames: { indicator: "*:size-4" },
      variants: { labelHidden: false, size: ["sm", "compact", "md", "lg"] },
    },
  ],
  defaultVariants: { labelHidden: false, size: "md" },
  slots: ["content", "indicator"],
  variants: {
    labelHidden: { false: {}, true: {} },
    size: {
      compact: {},
      lg: {},
      md: {},
      sm: {},
      xs: { indicator: "*:size-3.5" },
    },
  },
});

export { copyButtonRecipe };
export type { CopyButtonPart, CopyButtonRecipeProps, CopyButtonSize };
