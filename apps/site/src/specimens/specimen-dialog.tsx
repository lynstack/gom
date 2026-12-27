import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { crossIcon } from "@/chrome/icons.tsx";
import { dialogRecipe } from "@lynstack/gom-react/dialog";

/** The classes of a dialog's parts, as its recipe gives them. */
type Parts = ReturnType<typeof dialogRecipe>;

/** The words of a dialog that stands still: its title line, what it holds, and its two actions. */
interface DialogWords {
  readonly title: string;
  readonly description: string;
  /** What the body says, or nothing for a dialog that only asks. */
  readonly body?: string;
  readonly quiet: string;
  readonly main: string;
  /** What the main action is for: `destructive` for what deletes. */
  readonly variant: "destructive" | "primary";
}

/** The words of the dialog that the anatomy draws: one with every part. */
const WITH_EVERY_PART: DialogWords = {
  body: "A voice keeps its recordings when it is renamed.",
  description: "This name appears in your list.",
  main: "Save",
  quiet: "Cancel",
  title: "Rename the voice",
  variant: "primary",
};

/** The title line: the title and the description, beside the button that closes. */
function headerOf(parts: Parts, words: DialogWords): ReactElement {
  return (
    <div className={parts.header} data-part="header">
      <div className={parts.heading} data-part="heading">
        <p className={parts.title} data-part="title">
          {words.title}
        </p>
        <p className={parts.description} data-part="description">
          {words.description}
        </p>
      </div>
      <span className={parts.closeTrigger} data-part="close-trigger">
        {crossIcon(parts.icon)}
      </span>
    </div>
  );
}

/** The window: its title line, what scrolls, and its actions. */
function windowOf(parts: Parts, words: DialogWords): ReactElement {
  return (
    <div className={parts.content} data-part="content">
      {headerOf(parts, words)}
      {words.body !== undefined && (
        <div className={parts.body} data-part="body">
          {words.body}
        </div>
      )}
      <div className={parts.footer} data-part="footer">
        <Button variant="ghost">{words.quiet}</Button>
        <Button variant={words.variant}>{words.main}</Button>
      </div>
    </div>
  );
}

/**
 * A dialog standing still: each part wears the classes of the recipe and
 * carries its name, in the place it has when a dialog is open. A real one
 * covers the page; this one stays in its frame, as tall as `frame` says,
 * and answers nothing. With no words it is the one the anatomy draws.
 */
function SpecimenDialog(props: {
  readonly frame?: string;
  readonly words?: DialogWords;
}): ReactNode {
  const { frame = "h-80", words = WITH_EVERY_PART } = props;
  const parts = dialogRecipe();
  return (
    <div
      className={`relative w-full max-w-xl overflow-hidden rounded-xl [transform:translateZ(0)] ${frame}`}
      inert
    >
      <div className={parts.backdrop} data-part="backdrop" />
      <div className={parts.positioner} data-part="positioner">
        {windowOf(parts, words)}
      </div>
    </div>
  );
}

export { SpecimenDialog };
export type { DialogWords };
