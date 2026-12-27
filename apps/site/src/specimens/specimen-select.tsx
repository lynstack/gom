import type { ReactElement, ReactNode } from "react";
import { checkIcon, lineIcon } from "@/chrome/icons.tsx";
import { selectRecipe } from "@lynstack/gom-react/select";

/** The classes of a select's parts, as its recipe gives them. */
type Parts = ReturnType<typeof selectRecipe>;

/** Options under a heading, in a select that stands still. */
interface SelectGroupWords {
  readonly heading?: string;
  readonly options: readonly string[];
}

/** The words of a select that stands still: its label, the option that holds, and its options. */
interface SelectWords {
  readonly description?: string;
  readonly error?: string;
  readonly groups: readonly SelectGroupWords[];
  readonly label: string;
  /** The option that holds: the trigger shows it, and the check is at its end. */
  readonly value: string;
}

/** The words of the select that the anatomy draws: each part of a select is among them. */
const VOICE: SelectWords = {
  description: "The voice that reads your text.",
  error: "This voice is no longer available.",
  groups: [
    { heading: "Tiếng Việt", options: ["Lan", "Minh"] },
    { heading: "English", options: ["Ava"] },
  ],
  label: "Voice",
  value: "Lan",
};

/** One option of the list, with the check at its end when it holds. */
function optionOf(parts: Parts, says: string, holds: boolean): ReactElement {
  return (
    <div className={parts.item} data-part="item" key={says}>
      <span className={parts.itemText} data-part="item-text">
        {says}
      </span>
      {holds && (
        <span className={parts.itemIndicator} data-part="item-indicator">
          {checkIcon()}
        </span>
      )}
    </div>
  );
}

/** The options of one group, under its heading when it has one. */
function groupOf(
  parts: Parts,
  group: SelectGroupWords,
  value: string,
): ReactElement {
  return (
    <div
      className={parts.itemGroup}
      data-part="item-group"
      key={group.options[0]}
    >
      {group.heading !== undefined && (
        <div className={parts.itemGroupLabel} data-part="item-group-label">
          {group.heading}
        </div>
      )}
      {group.options.map((says: string) =>
        optionOf(parts, says, says === value),
      )}
    </div>
  );
}

/** The trigger, with the option that holds and the arrow at its end. */
function triggerOf(parts: Parts, value: string): ReactElement {
  return (
    <div className={parts.trigger} data-part="trigger">
      <span className={parts.valueText} data-part="value-text">
        {value}
      </span>
      <span className={parts.indicator} data-part="indicator">
        {lineIcon("m4 6 4 4 4-4", "")}
      </span>
    </div>
  );
}

/** The label and the description, above the trigger. */
function textOf(parts: Parts, words: SelectWords): ReactElement {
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

/** The list, under the trigger, as wide as it. */
function listOf(parts: Parts, words: SelectWords): ReactElement {
  return (
    <div className={`${parts.positioner} -mt-0.5`} data-part="positioner">
      <div className={`${parts.content} w-full`} data-part="content">
        {words.groups.map((group: SelectGroupWords) =>
          groupOf(parts, group, words.value),
        )}
      </div>
    </div>
  );
}

/**
 * A select standing still, open: each part wears the classes of the
 * recipe and carries its name, with the list under its trigger, 4 px
 * from it, or under its error. A real list floats over the page, and
 * over the error; this one stays, and answers nothing. With no words it
 * is the one the anatomy draws.
 */
function SpecimenSelect(props: { readonly words?: SelectWords }): ReactNode {
  const { words = VOICE } = props;
  const parts = selectRecipe();
  return (
    <div className={`${parts.root} w-full max-w-64`} data-part="root" inert>
      {textOf(parts, words)}
      {triggerOf(parts, words.value)}
      {words.error !== undefined && (
        <span className={parts.errorText} data-part="error-text">
          {words.error}
        </span>
      )}
      {listOf(parts, words)}
    </div>
  );
}

export { SpecimenSelect };
export type { SelectWords };
