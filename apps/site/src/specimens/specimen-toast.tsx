import type { ReactElement, ReactNode } from "react";
import { crossIcon } from "@/chrome/icons.tsx";
import { toastRecipe } from "@lynstack/gom-react/toast";

/** The classes of a toast's parts, as its recipe gives them. */
type Parts = ReturnType<typeof toastRecipe>;

/** The words of a toast that stands still, and how it went. */
interface ToastWords {
  readonly action?: string;
  readonly description?: string;
  readonly title: string;
  readonly variant: "destructive" | "success";
}

/** The words of the toast that the anatomy draws: one with every part. */
const WITH_EVERY_PART: ToastWords = {
  action: "Undo",
  description: "You can bring it back.",
  title: "Voice deleted",
  variant: "success",
};

/** The words of the button that closes every toast, as the anatomy draws it. */
const CLEAR_ALL = "Clear all";

/** The sign of each mark that stands still, in its circle: a check, and an exclamation mark. */
const SIGNS = {
  destructive: "M10 5.6v5M10 14v.01",
  success: "m6 10.4 2.7 2.7L14 7",
} as const;

/** The mark of the variant: a circle that the classes fill, with its sign in the color of their text. */
function markOf(parts: Parts, variant: ToastWords["variant"]): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className={parts.mark}
      data-part="mark"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 20 20"
    >
      <path d="M10 1a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z" strokeWidth="0" />
      <path
        d={SIGNS[variant]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

/** The words, and the action after them when the toast has one. */
function bodyOf(parts: Parts, words: ToastWords): ReactElement {
  return (
    <div className={parts.body} data-part="body">
      <div className={parts.words} data-part="words">
        <div className={parts.title} data-part="title">
          {words.title}
        </div>
        {words.description !== undefined && (
          <div className={parts.description} data-part="description">
            {words.description}
          </div>
        )}
      </div>
      {words.action !== undefined && (
        <span className={parts.actionTrigger} data-part="action-trigger">
          {words.action}
        </span>
      )}
    </div>
  );
}

/** The toast itself: its mark, its words, and the button that closes it. */
function boxOf(parts: Parts, words: ToastWords): ReactElement {
  return (
    <div className={parts.root} data-part="root" data-side="top">
      {markOf(parts, words.variant)}
      {bodyOf(parts, words)}
      <span className={parts.closeTrigger} data-part="close-trigger">
        {crossIcon(parts.icon)}
      </span>
    </div>
  );
}

/**
 * A toast standing still: each part wears the classes of the recipe and
 * carries its name. A real one floats at the edge of the screen, and
 * leaves; this one stays in the page, as wide as its place at most, and
 * answers nothing. With no words it is the one the anatomy draws, with
 * the button that closes every toast under it, which a real one shows
 * beyond the oldest toast of several.
 */
function SpecimenToast(props: { readonly words?: ToastWords }): ReactNode {
  const { words } = props;
  const drawn = words ?? WITH_EVERY_PART;
  const parts = toastRecipe({ variant: drawn.variant });
  return (
    <div
      className={`${parts.group} flex w-full max-w-90 flex-col items-end gap-2`}
      data-part="group"
      inert
    >
      {boxOf(parts, drawn)}
      {words === undefined && (
        <span className={parts.clearTrigger} data-part="clear-trigger">
          {CLEAR_ALL}
        </span>
      )}
    </div>
  );
}

export { SpecimenToast };
export type { ToastWords };
