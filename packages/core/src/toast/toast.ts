import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

import { LOOKS, PRESSED, SIZES, WORDS } from "#src/parts/button-parts.ts";
import { BOX } from "#src/parts/float-parts.ts";
import { TOAST_LAYER } from "#src/parts/layer.ts";
import { buttonRecipe } from "#src/button/button.ts";
import { iconButtonRecipe } from "#src/icon-button/icon-button.ts";

/**
 * A part of a toast, by the name Ark UI gives it where it has one.
 * `group` is the toast region, at the edge of the viewport; `root` is
 * one toast; `mark` is the status icon of its variant; `body` holds
 * `words`, the `title` and the `description`, with `actionTrigger`, its
 * one action, after them; `closeTrigger` is its close button, and
 * `icon` the cross in that button; `clearTrigger` is the button that
 * dismisses every toast, rendered after the oldest one.
 */
type ToastPart =
  | "group"
  | "root"
  | "mark"
  | "body"
  | "words"
  | "title"
  | "description"
  | "actionTrigger"
  | "closeTrigger"
  | "icon"
  | "clearTrigger";

/** The outcome a toast reports, shown by its status icon. */
type ToastVariant = "neutral" | "success" | "warning" | "destructive";

/** The options of the recipe of a toast. */
interface ToastRecipeProps {
  /**
   * The colors of `mark`. `neutral` renders no icon.
   *
   * @default "neutral"
   */
  readonly variant?: ToastVariant | undefined;
  /**
   * Classes added to a part, for the properties the recipe does not
   * set: on `group`, a margin that moves the toasts clear of a bar of
   * your app.
   */
  readonly classNames?: SlotClasses<ToastPart> | undefined;
}

/** How the words of a toast fade in as a pile spreads, over the 200 ms that the toast moves in. */
const FADE = "[transition:opacity_200ms_cubic-bezier(0.32,0.72,0,1)]";

/** What a toast behind the front one of a pile holds, which is not seen. */
const BEHIND = "group-data-overlap:group-data-sibling:opacity-0";

/** The mark in forced colors: its shape in the color of the words, and its sign in that of the box. */
const FORCED =
  "forced-colors:fill-[CanvasText] forced-colors:stroke-[CanvasText] forced-colors:text-[color:Canvas]";

/**
 * A line of words that is cut where its line ends, and shown whole,
 * wrapped, in the toast that has the pointer on it or the focus in it.
 * What cuts a line cuts the marks that stand over it too, so the line
 * has 4 px of room above and under it, which its margin takes back.
 */
const CUT =
  "truncate py-1 group-hover:whitespace-normal group-focus-within:whitespace-normal";

/**
 * The classes of each part of a toast, a short message rendered over
 * the page at the edge of the viewport. They are written for Ark UI's
 * Toast, which positions each toast by variables on it: `--x` and
 * `--y`, its position, `--scale`, `--height`, `--opacity` and
 * `--z-index`. A toast slides in from the edge and out toward it by its
 * `data-state`, `open` or `closed`. Toasts in a collapsed stack have
 * `data-overlap`, and all but the front one `data-sibling`: such a toast
 * shows only its box, as tall as the front one, and one behind the third
 * is hidden. Where Ark UI positions the toasts at the top of the
 * viewport, `data-side="top"`, a toast is as wide as the region. The
 * root is a container, queried for its own width: where it has 288 px
 * for its content, the action is at the end of the line of the text,
 * and under the text where it has less.
 *
 * `clearTrigger` takes the style that Ark UI sets on the oldest toast,
 * and is positioned after it by `--offset` and `--initial-height`: the
 * position of that toast in an expanded stack, and its height. It is
 * hidden, and cannot be clicked, after a toast in a collapsed stack, and
 * with `data-state="closed"`.
 */
const toastRecipe: SlotRecipe<ToastPart, ToastRecipeProps> = sva({
  base: {
    // Its words stay on one line: it takes its room from those of the toast.
    actionTrigger: buttonRecipe({
      className: "shrink-0 whitespace-nowrap",
      size: "sm",
      variant: "outline",
    }),
    // The action is 8 px under the words, or 12 px after them.
    body: `flex min-w-0 flex-1 flex-col items-start gap-2 @2xs:flex-row @2xs:gap-3 ${FADE} ${BEHIND}`,
    // An outline button of 32 px with the shadow of what floats, 8 px
    // beyond the oldest toast, at the end. It slides with the toasts,
    // and fades in and out with the pile.
    clearTrigger: `${PRESSED} ${WORDS} ${SIZES.sm} ${LOOKS.outline} end-0 z-(--z-index) whitespace-nowrap shadow-lg [transition:color_150ms,background-color_150ms,border-color_150ms,scale_120ms_ease-out,opacity_200ms_cubic-bezier(0.32,0.72,0,1),translate_200ms_cubic-bezier(0.32,0.72,0,1)] [translate:0_calc(var(--lift)*(var(--offset)+var(--initial-height)+var(--gap)))] peer-data-overlap:pointer-events-none peer-data-overlap:opacity-0 data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0`,
    closeTrigger: `${iconButtonRecipe({ size: "sm", variant: "ghost" })} ${BEHIND}`,
    // 2 px under the title.
    description: `-mt-0.5 -mb-1 text-muted-foreground ${CUT}`,
    // The place has no size of its own, so it shows no ring: while it has
    // the focus, each toast in it does.
    group: `${TOAST_LAYER} outline-none`,
    icon: "size-4",
    // 20 px, level with the first line.
    mark: `mt-1.5 size-5 shrink-0 ${FADE} pointer-coarse:mt-3 ${BEHIND}`,
    // 360 px wide, and never wider than the screen less 16 px at each
    // side: it is a fieldset, which is else as wide as its words at
    // least. It is as tall as what it holds, and in a pile as tall as
    // Ark UI says, at once: only where it stands, its size and its
    // opacity change over time. Ark UI keeps the pointer in the toasts
    // across the 8 px over each of them, by a part of its own: at the
    // top of a screen, where the toasts go down, that part hangs under
    // its toast.
    root: `group peer @container flex w-90 max-w-[calc(100vw-2rem)] min-w-0 items-start gap-3 ${BOX} z-(--z-index) py-2 ps-4 pe-2 text-start opacity-(--opacity) [scale:var(--scale)] [transition:translate_200ms_cubic-bezier(0.32,0.72,0,1),scale_200ms_cubic-bezier(0.32,0.72,0,1),opacity_200ms_cubic-bezier(0.32,0.72,0,1)] [translate:var(--x)_var(--y)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring in-focus:outline-2 in-focus:outline-offset-2 in-focus:outline-ring data-overlap:h-(--height) data-overlap:nth-[n+4]:opacity-0 data-[side=top]:w-full data-[side=top]:*:data-[ghost=after]:top-full data-[state=closed]:[transition:translate_140ms_ease-in,opacity_140ms_ease-in]`,
    title: `-my-1 font-medium ${CUT}`,
    // The words, 6 px from the box's room, so that a title of one line is
    // level with the buttons: 12 px under a finger. A word longer than
    // its line breaks, where the words show whole.
    words:
      "flex min-w-0 flex-col self-stretch py-1.5 wrap-break-word @2xs:flex-1 pointer-coarse:py-3",
  },
  defaultVariants: { variant: "neutral" },
  slots: [
    "group",
    "root",
    "mark",
    "body",
    "words",
    "title",
    "description",
    "actionTrigger",
    "closeTrigger",
    "icon",
    "clearTrigger",
  ],
  // The shape of a mark is filled, with its sign in the other color of
  // its pair. `neutral` draws no mark. Forced colors leaves a drawing its
  // own colors, so there the shape is told to take the color of the words,
  // and its sign that of the box.
  variants: {
    variant: {
      destructive: {
        mark: `fill-destructive stroke-destructive text-destructive-foreground ${FORCED}`,
      },
      neutral: {},
      success: {
        mark: `fill-success-foreground stroke-success-foreground text-success ${FORCED}`,
      },
      warning: {
        mark: `fill-warning-foreground stroke-warning-foreground text-warning ${FORCED}`,
      },
    },
  },
});

export { toastRecipe };
export type { ToastPart, ToastRecipeProps, ToastVariant };
