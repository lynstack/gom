import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import type { AvatarSize } from "#src/avatar/avatar.ts";

/**
 * A part of a group of avatars. Ark UI has no name for what stands in
 * `root`: the `label` is read and not seen, an `item` holds each avatar,
 * and the last one holds `rest`, the circle with the number of those that
 * are not shown.
 */
type AvatarGroupPart = "root" | "label" | "item" | "rest";

/** The options of the avatar group recipe. */
interface AvatarGroupRecipeProps {
  /**
   * The width and height of each circle: 20 px for `sm`, 28 px for `md`,
   * 40 px for `lg`, as for an avatar.
   *
   * @default "md"
   */
  readonly size?: AvatarSize | undefined;
  /** Classes added to a part, for what the recipe does not set: on `root`, margin, grid placement. */
  readonly classNames?: SlotClasses<AvatarGroupPart> | undefined;
}

/**
 * Two initials in what shows of a circle that the next one lies on: a
 * little closer to each other, and 1 px toward the start, which is the
 * middle of what shows.
 */
const CENTERED =
  "not-last:tracking-tight not-last:[&_[data-part=fallback]]:-translate-x-px";

/**
 * The class names of each part of a group of avatars: a row of circles,
 * each over the end of the one before it, by 4 px at `sm` and `md` and by
 * 7 px at `lg`, so that two initials stay whole.
 *
 * Each circle but the last is cut where the next one lies, by a mask: a
 * hole around the center of the next circle, as wide as that circle and a
 * gap of 1.5 px around it, or of 2 px at `lg`. The gap is a hole and not
 * an edge in the color of the surface, so it is right on any surface. Any
 * opaque color does for what a mask keeps, and no theme sets this one. The
 * hole is placed from the left: it is written for text that runs from
 * left to right.
 */
const avatarGroupRecipe: SlotRecipe<AvatarGroupPart, AvatarGroupRecipeProps> =
  sva({
    base: {
      item: "flex",
      label: "sr-only",
      rest: "inline-flex items-center justify-center rounded-full border-border bg-card font-semibold text-muted-foreground tabular-nums",
      root: "relative inline-flex shrink-0 align-middle",
    },
    defaultVariants: { size: "md" },
    slots: ["root", "label", "item", "rest"],
    variants: {
      size: {
        lg: {
          item: `[[data-part=item]+&]:-ms-1.75 not-last:[mask:radial-gradient(circle_at_53px_50%,transparent_22px,CanvasText_22.5px)] ${CENTERED}`,
          rest: "h-10 min-w-10 border-2 px-1.5 text-sm/none",
        },
        md: {
          item: `[[data-part=item]+&]:-ms-1 not-last:[mask:radial-gradient(circle_at_38px_50%,transparent_15.5px,CanvasText_16px)] ${CENTERED}`,
          rest: "h-7 min-w-7 border-2 px-1 text-xs/none",
        },
        sm: {
          item: "[[data-part=item]+&]:-ms-1 not-last:[mask:radial-gradient(circle_at_26px_50%,transparent_11.5px,CanvasText_12px)]",
          rest: "h-5 min-w-5 border px-0.5 text-[0.625rem]/none",
        },
      },
    },
  });

export { avatarGroupRecipe };
export type { AvatarGroupPart, AvatarGroupRecipeProps };
