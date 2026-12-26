import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import {
  BODY,
  CLOSE,
  DESCRIPTION,
  FOOTER,
  HEADER,
  HEADING,
  ICON,
  SURFACE,
  TITLE,
} from "#src/parts/dialog-parts.ts";
import { CLOSES } from "#src/parts/close-parts.ts";
import { LAYER } from "#src/parts/layer.ts";

/**
 * A part of a dialog, by the name Ark UI gives it where it has one.
 * `backdrop` dims the page; `positioner` covers the viewport and centers
 * `content`, the window; `header` holds `heading`, with the `title` and
 * the `description`, next to `closeTrigger`, the close button, with its
 * `icon`; `body` scrolls, and `footer` holds the actions.
 */
type DialogPart =
  | "backdrop"
  | "positioner"
  | "content"
  | "header"
  | "heading"
  | "title"
  | "description"
  | "closeTrigger"
  | "icon"
  | "body"
  | "footer";

/** The maximum width of the window: 384 px, 448 px or 640 px. */
type DialogSize = "sm" | "md" | "lg";

/** The options of the recipe of a dialog. */
interface DialogRecipeProps {
  /**
   * The maximum width of `content`: 384 px for `sm`, 448 px for `md`,
   * 640 px for `lg`.
   *
   * @default "md"
   */
  readonly size?: DialogSize | undefined;
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `content`, a minimum height. The width is set by `size`: a
   * class for another width would not override the recipe's, and the
   * order of the stylesheet would decide which of the two applies.
   */
  readonly classNames?: SlotClasses<DialogPart> | undefined;
}

/**
 * The classes of each part of a dialog, a window in the middle of the
 * viewport. The backdrop and the window animate in and out by their
 * `data-state`, `open` or `closed`, as Ark UI's Dialog sets it, and must
 * be removed from the DOM once the exit animation ends. The recipe only
 * styles a dialog: the focus trap and closing are the component's.
 */
const dialogRecipe: SlotRecipe<DialogPart, DialogRecipeProps> = sva({
  base: {
    backdrop: `fixed inset-0 ${LAYER} bg-scrim data-[state=closed]:animate-dialog-scrim-out data-[state=open]:animate-dialog-scrim-in`,
    body: `${BODY} last:pb-5`,
    closeTrigger: `${CLOSES} ${CLOSE}`,
    // Never taller than the viewport less the positioner's padding. Its width comes from `size`.
    content: `${SURFACE} max-h-full rounded-3xl border data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in`,
    description: DESCRIPTION,
    footer: `${FOOTER} pb-5`,
    header: `${HEADER} pt-3`,
    heading: HEADING,
    icon: ICON,
    // At least 16 px from each edge of the viewport.
    positioner: `fixed inset-0 ${LAYER} flex items-center justify-center p-4`,
    title: TITLE,
  },
  defaultVariants: { size: "md" },
  slots: [
    "backdrop",
    "positioner",
    "content",
    "header",
    "heading",
    "title",
    "description",
    "closeTrigger",
    "icon",
    "body",
    "footer",
  ],
  // The window fills the width available, up to this maximum.
  variants: {
    size: {
      lg: { content: "max-w-160" },
      md: { content: "max-w-md" },
      sm: { content: "max-w-sm" },
    },
  },
});

export { dialogRecipe };
export type { DialogPart, DialogRecipeProps, DialogSize };
