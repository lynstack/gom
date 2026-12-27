import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { crossIcon } from "@/chrome/icons.tsx";
import { sheetRecipe } from "@lynstack/gom-react/sheet";
import { textFieldRecipe } from "@lynstack/gom-react/text-field";

/** The classes of a sheet's parts, as its recipe gives them. */
type Parts = ReturnType<typeof sheetRecipe>;

/** The words of a sheet that stands still: its title, what it holds, and its action. */
interface SheetWords {
  readonly title: string;
  readonly description?: string;
  /** What it holds: lines to choose from, or the labels of the fields of a form. */
  readonly lines: readonly string[];
  readonly holds: "choices" | "fields";
  readonly action: string;
}

/** The words of the sheet that the anatomy draws: one with every part. */
const WITH_EVERY_PART: SheetWords = {
  action: "Use this voice",
  description: "It reads every page from now on.",
  holds: "choices",
  lines: ["Lan’s voice", "Southern voice"],
  title: "Choose a voice",
};

/** The title line: the title and the description, beside the button that closes. */
function headerOf(parts: Parts, words: SheetWords): ReactElement {
  return (
    <div className={parts.header} data-part="header">
      <div className={parts.heading} data-part="heading">
        <p className={parts.title} data-part="title">
          {words.title}
        </p>
        {words.description !== undefined && (
          <p className={parts.description} data-part="description">
            {words.description}
          </p>
        )}
      </div>
      <span className={parts.closeTrigger} data-part="close-trigger">
        {crossIcon(parts.icon)}
      </span>
    </div>
  );
}

/** One line of what the sheet holds: a choice, or a field of a form with its label. */
function lineOf(line: string, holds: SheetWords["holds"]): ReactElement {
  const field = textFieldRecipe();
  return holds === "choices" ? (
    <li
      className="border-border py-3 font-medium not-first:border-t"
      key={line}
    >
      {line}
    </li>
  ) : (
    <li className={`${field.root} pb-4`} key={line}>
      <span className={field.label}>{line}</span>
      <span className={`${field.input} h-10`} />
    </li>
  );
}

/** The sheet: the edge that a finger pulls, its title line, what scrolls, and its action. */
function sheetOf(parts: Parts, words: SheetWords): ReactElement {
  return (
    <div className={parts.content} data-part="content">
      <div className={parts.grabber} data-part="grabber">
        <div className={parts.grabberIndicator} data-part="grabber-indicator" />
      </div>
      {headerOf(parts, words)}
      <ul className={parts.body} data-part="body">
        {words.lines.map((line: string) => lineOf(line, words.holds))}
      </ul>
      <div className={parts.footer} data-part="footer">
        <Button variant="primary">{words.action}</Button>
      </div>
    </div>
  );
}

/**
 * A sheet standing still: each part wears the classes of the recipe and
 * carries its name, in the place it has when a sheet is open. A real one
 * comes up from the bottom of the screen, as tall as most of it at most;
 * this one stays in its frame, as tall as `frame` says, takes that share
 * of the frame at most, and answers nothing. With no words it is the one
 * the anatomy draws.
 */
function SpecimenSheet(props: {
  readonly frame?: string;
  readonly words?: SheetWords;
}): ReactNode {
  const { frame = "h-88", words = WITH_EVERY_PART } = props;
  const parts = sheetRecipe();
  return (
    <div
      className={`relative w-full max-w-xl overflow-hidden rounded-xl [transform:translateZ(0)] [&_[data-part=content]]:max-h-[85%] ${frame}`}
      inert
    >
      <div className={parts.backdrop} data-part="backdrop" />
      <div className={parts.positioner} data-part="positioner">
        {sheetOf(parts, words)}
      </div>
    </div>
  );
}

export { SpecimenSheet };
export type { SheetWords };
