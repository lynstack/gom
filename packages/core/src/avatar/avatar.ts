import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/** The width and the height of an avatar: 20 px for `sm`, 28 px for `md`, 40 px for `lg`. */
type AvatarSize = "sm" | "md" | "lg";

/**
 * The ring of each identity, by the number of its token. It tells apart,
 * and has 3:1 against the fill and against the surface around it.
 */
const RINGS = {
  1: { root: "border-identity-1" },
  2: { root: "border-identity-2" },
  3: { root: "border-identity-3" },
  4: { root: "border-identity-4" },
  5: { root: "border-identity-5" },
} as const satisfies Record<AvatarIdentity, { readonly root: string }>;

/** One of the five colors that distinguish people and devices, by the number of its token: `identity-1` to `identity-5`. */
type AvatarIdentity = 1 | 2 | 3 | 4 | 5;

/**
 * The circle of each size, 20, 28 and 40 px, with its ring and its
 * initials. 10 px is one letter in a mark, under every text of the scale.
 */
const CIRCLES = {
  lg: { fallback: "text-sm/none", root: "size-10 border-2" },
  md: { fallback: "text-xs/none", root: "size-7 border-2" },
  sm: { fallback: "text-[0.625rem]/none", root: "size-5 border" },
} as const satisfies Record<AvatarSize, unknown>;

/**
 * A part of an avatar, named as Ark UI names it where it has one. `root`
 * is the circle; `fallback` holds the initials, and `image` is the image
 * that replaces them. Ark UI has no name for `mark`, which holds your
 * own status indicator.
 */
type AvatarPart = "root" | "fallback" | "image" | "mark";

/** The options of the avatar recipe. */
interface AvatarRecipeProps {
  /**
   * The color of the ring. `none` is a plain border, in `border`, which
   * distinguishes nobody. Only the recipe names it: the component takes
   * no `none`, and renders it for an avatar with no `identity`.
   *
   * @default "none"
   */
  readonly identity?: AvatarIdentity | "none" | undefined;
  /**
   * The width and height of the avatar.
   *
   * @default "md"
   */
  readonly size?: AvatarSize | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, a margin, or a position in a row or a grid.
   */
  readonly classNames?: SlotClasses<AvatarPart> | undefined;
}

/**
 * The classes of each part of an avatar: a circle that never shrinks in
 * a row, filled with `card`, with a ring of 1 px at `sm` and of 2 px
 * above. They are written for Ark UI's Avatar, which hides the image
 * until it has loaded and the initials from then on, each with the
 * `hidden` attribute. The image fills the circle inside the ring, and
 * the mark sits at the bottom end corner, 4 px past the inside of the
 * ring.
 */
const avatarRecipe: SlotRecipe<AvatarPart, AvatarRecipeProps> = sva({
  base: {
    // In capitals, whatever the app gives, on a line as tall as they are.
    fallback: "font-semibold uppercase",
    // Cut to the circle, and to its middle when it is not square.
    image: "absolute inset-0 size-full rounded-full object-cover",
    mark: "absolute -end-1 -bottom-1 grid",
    // The fill is there under a picture too, for one with a clear ground
    // and for one that is still loading.
    root: "relative inline-grid shrink-0 place-items-center rounded-full bg-card align-middle text-card-foreground",
  },
  defaultVariants: { identity: "none", size: "md" },
  slots: ["root", "fallback", "image", "mark"],
  variants: {
    // A plain ring is decoration, as the edge of a card is.
    identity: { ...RINGS, none: { root: "border-border" } },
    size: CIRCLES,
  },
});

export { avatarRecipe };
export type { AvatarIdentity, AvatarPart, AvatarRecipeProps, AvatarSize };
