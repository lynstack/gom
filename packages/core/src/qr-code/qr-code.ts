import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a QR code, under the name Ark UI gives it: `root` is the
 * light square, `frame` the drawing in it, and `pattern` its dark
 * modules.
 */
type QrCodePart = "root" | "frame" | "pattern";

/** The side of a QR code: 96 px for `sm`, 208 px for `md`. */
type QrCodeSize = "sm" | "md";

/** The options of the QR code recipe. */
interface QrCodeRecipeProps {
  /**
   * The side of the square: 96 or 208 px.
   *
   * @default "md"
   */
  readonly size?: QrCodeSize | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, grid placement.
   */
  readonly classNames?: SlotClasses<QrCodePart> | undefined;
}

/** A recipe that takes what a QR code's takes, and gives each of its parts its classes. */
type QrCodeRecipe = SlotRecipe<QrCodePart, QrCodeRecipeProps>;

/**
 * The class names of each part of a QR code: a square that never
 * stretches, dark on light in every theme and scheme, since many
 * scanners read no other. The quiet zone, the light margin that a
 * scanner needs, is part of the drawing: the square has no padding.
 */
const qrCodeRecipe: QrCodeRecipe = sva({
  base: {
    // Its modules touch, and a smoothed edge would leave a light line
    // between two of them.
    frame: "size-full [shape-rendering:crispEdges]",
    pattern: "fill-qr-foreground",
    // Forced colors would turn it light on dark, or take its fill away.
    root: "shrink-0 overflow-hidden rounded-xl bg-qr forced-color-adjust-none",
  },
  defaultVariants: { size: "md" },
  slots: ["root", "frame", "pattern"],
  variants: {
    size: {
      md: { root: "size-52" },
      sm: { root: "size-24" },
    },
  },
});

export { qrCodeRecipe };
export type { QrCodePart, QrCodeRecipeProps, QrCodeSize };
