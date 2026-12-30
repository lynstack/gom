import type { ReactElement, ReactNode } from "react";
import { checkIcon, lineIcon } from "@/chrome/icons.tsx";
import { SpecimenComboboxBox } from "@/specimens/specimen-combobox-box.tsx";
import { comboboxRecipe } from "@lynstack/gom-react/combobox";

/** The classes of a combobox's parts, as its recipe gives them. */
type Parts = ReturnType<typeof comboboxRecipe>;

/** An option of a combobox that stands still: its label as `[before, typed, after]`, and what shows under it. */
interface OptionWords {
  readonly description?: string;
  readonly label: readonly [string, string, string];
}

/** The words of a combobox that stands still: its label, what it holds, what is typed in it and what that finds. */
interface ComboboxWords {
  /** The row that creates an option. */
  readonly create?: string;
  readonly description?: string;
  readonly error?: string;
  readonly heading?: string;
  /** The labels that a combobox of several values holds as chips. Left out, it holds one value. */
  readonly holds?: readonly string[];
  readonly label: string;
  readonly options: readonly OptionWords[];
  /** The label of the option that holds, which has the check at its end. */
  readonly selected?: string;
  /** What the input shows. */
  readonly typed: string;
}

/** The words of the combobox that the anatomy draws: each part of a combobox is among them, but the line of an empty list. */
const PEOPLE: ComboboxWords = {
  create: "Invite “an”",
  description: "They can read and comment.",
  error: "Choose one more person.",
  heading: "Your team",
  holds: ["Nguyễn Ánh Lan"],
  label: "Invite people",
  options: [
    { description: "anna@example.com", label: ["", "An", "na Martin"] },
    { description: "lan@example.com", label: ["Nguyễn ", "Án", "h Lan"] },
  ],
  selected: "Nguyễn Ánh Lan",
  typed: "an",
};

/** The label of an option, with what is typed marked in it. */
function labelOf(parts: Parts, label: OptionWords["label"]): ReactElement {
  const [before, typed, after] = label;
  return (
    <span className={parts.itemText} data-part="item-text">
      {before}
      {typed !== "" && (
        <mark className={parts.itemMatch} data-part="item-match">
          {typed}
        </mark>
      )}
      {after}
    </span>
  );
}

/** One option of the list, with what is typed marked in its label, and the check at its end when it holds. */
function optionOf(
  parts: Parts,
  option: OptionWords,
  selected: string | undefined,
): ReactElement {
  const label = option.label.join("");
  return (
    <div className={parts.item} data-part="item" key={label}>
      <span className={parts.itemContent} data-part="item-content">
        {labelOf(parts, option.label)}
        {option.description !== undefined && (
          <span className={parts.itemDescription} data-part="item-description">
            {option.description}
          </span>
        )}
      </span>
      {label === selected && (
        <span className={parts.itemIndicator} data-part="item-indicator">
          {checkIcon()}
        </span>
      )}
    </div>
  );
}

/** The row that creates an option, at the end of the list. */
function createRowOf(parts: Parts, says: string): ReactElement {
  return (
    <div className={parts.item} data-part="item">
      <span className={parts.itemIcon} data-part="item-icon">
        {lineIcon("M8 3.5v9M3.5 8h9", "size-4")}
      </span>
      <span className={parts.itemContent} data-part="item-text">
        {says}
      </span>
    </div>
  );
}

/** The label and the description, above the box. */
function textOf(parts: Parts, words: ComboboxWords): ReactElement {
  return (
    <div className={parts.text} data-part="text">
      <span className={parts.label} data-part="label">
        {words.label}
      </span>
      {words.description !== undefined && (
        <span className={parts.helperText} data-part="helper-text">
          {words.description}
        </span>
      )}
    </div>
  );
}

/** The options, under their heading when they have one. */
function groupOf(parts: Parts, words: ComboboxWords): ReactNode {
  const options = words.options.map((option: OptionWords) =>
    optionOf(parts, option, words.selected),
  );
  return words.heading === undefined ? (
    options
  ) : (
    <div className={parts.itemGroup} data-part="item-group">
      <div className={parts.itemGroupLabel} data-part="item-group-label">
        {words.heading}
      </div>
      {options}
    </div>
  );
}

/** The list, under the box, as wide as it. */
function listOf(parts: Parts, words: ComboboxWords): ReactElement {
  return (
    <div className={`${parts.positioner} -mt-0.5`} data-part="positioner">
      <div className={`${parts.content} w-full`} data-part="content">
        {groupOf(parts, words)}
        {words.create !== undefined && createRowOf(parts, words.create)}
      </div>
    </div>
  );
}

/**
 * A combobox standing still, open: each part wears the classes of the
 * recipe and carries its name, with the list under its box, 4 px from
 * it, or under its error. A real list floats over the page; this one
 * stays, and answers nothing. With no words it is the one the anatomy
 * draws.
 */
function SpecimenCombobox(props: {
  readonly words?: ComboboxWords;
}): ReactNode {
  const { words = PEOPLE } = props;
  const parts = comboboxRecipe({ multiple: words.holds !== undefined });
  return (
    <div className={`${parts.root} w-full max-w-72`} data-part="root" inert>
      {textOf(parts, words)}
      <SpecimenComboboxBox
        holds={words.holds}
        parts={parts}
        typed={words.typed}
      />
      {words.error !== undefined && (
        <span className={parts.errorText} data-part="error-text">
          {words.error}
        </span>
      )}
      {listOf(parts, words)}
    </div>
  );
}

export { SpecimenCombobox };
export type { ComboboxWords };
