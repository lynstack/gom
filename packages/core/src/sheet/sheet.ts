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
 * A part of a sheet: those of a dialog, with `grabber`, the top edge
 * that the user drags, and `grabberIndicator`, the drag handle rendered
 * in it.
 */
type SheetPart =
  | "backdrop"
  | "positioner"
  | "content"
  | "grabber"
  | "grabberIndicator"
  | "header"
  | "heading"
  | "title"
  | "description"
  | "closeTrigger"
  | "icon"
  | "body"
  | "footer";

/** The options of the recipe of a sheet. */
interface SheetRecipeProps {
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `content`, a minimum height. The width is set by the recipe.
   */
  readonly classNames?: SlotClasses<SheetPart> | undefined;
}

/** The safe area at the bottom edge of a phone, and at least 20 px. */
const BOTTOM = "pb-[max(1.25rem,env(safe-area-inset-bottom))]";

/**
 * The same under the body when it is the last part. Written whole: a
 * class put together from two pieces is one that Tailwind never reads.
 */
const BOTTOM_WHEN_LAST = "last:pb-[max(1.25rem,env(safe-area-inset-bottom))]";

/**
 * The classes of each part of a sheet, which slides up from the bottom
 * edge of the viewport and is dragged down to close. They are written
 * for Ark UI's Drawer, which moves the sheet with the pointer by a
 * transform of its own and reports the drag in
 * `--drawer-swipe-progress`: the sheet slides in and out by `translate`,
 * which adds to that transform, and the backdrop fades by that progress.
 */
const sheetRecipe: SlotRecipe<SheetPart, SheetRecipeProps> = sva({
  base: {
    backdrop: `fixed inset-0 ${LAYER} bg-scrim opacity-[calc(1-var(--drawer-swipe-progress,0))] data-[state=closed]:animate-sheet-scrim-out data-[state=open]:animate-sheet-scrim-in`,
    body: `${BODY} ${BOTTOM_WHEN_LAST}`,
    closeTrigger: `${CLOSES} ${CLOSE}`,
    // At most 640 px wide and 85% of the viewport's height. The
    // transition moves it back up when the user releases a short drag.
    content: `${SURFACE} max-h-[85dvh] max-w-160 rounded-t-4xl border-x border-t [transition:transform_280ms_cubic-bezier(0.32,0.72,0,1)] data-[state=closed]:animate-sheet-out data-[state=open]:animate-sheet-in`,
    description: DESCRIPTION,
    footer: `${FOOTER} ${BOTTOM}`,
    grabber: "flex shrink-0 justify-center pt-2",
    // In the color of a control's border: it marks where to drag.
    grabberIndicator: "h-1 w-9 rounded-full bg-input",
    header: `${HEADER} pt-1`,
    heading: HEADING,
    icon: ICON,
    positioner: `fixed inset-0 ${LAYER} flex items-end justify-center`,
    title: TITLE,
  },
  slots: [
    "backdrop",
    "positioner",
    "content",
    "grabber",
    "grabberIndicator",
    "header",
    "heading",
    "title",
    "description",
    "closeTrigger",
    "icon",
    "body",
    "footer",
  ],
  variants: {},
});

export { sheetRecipe };
export type { SheetPart, SheetRecipeProps };
