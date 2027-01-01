import type { ReactElement, ReactNode } from "react";
import type { comboboxRecipe } from "@lynstack/gom-react/combobox";
import { lineIcon } from "@/chrome/icons.tsx";

/** The classes of a combobox's parts, as its recipe gives them. */
type Parts = ReturnType<typeof comboboxRecipe>;

/** What a SpecimenComboboxBox takes: the classes of its parts, the chips it holds, if it can hold several, and what is typed. */
interface SpecimenComboboxBoxProps {
  readonly holds: readonly string[] | undefined;
  readonly parts: Parts;
  readonly typed: string;
}

/** The cross of a button that removes. */
const CROSS = "m4.5 4.5 7 7m0-7-7 7";

/** One option that holds, with the button that removes it. */
function chipOf(parts: Parts, says: string): ReactElement {
  const cross = (
    <span className={parts.chipDeleteIcon} data-part="chip-delete-icon">
      {lineIcon(CROSS, "")}
    </span>
  );
  return (
    <span className={parts.chip} data-part="chip" key={says}>
      <span className={parts.chipText} data-part="chip-text">
        {says}
      </span>
      <span className={parts.chipDeleteTrigger} data-part="chip-delete-trigger">
        {cross}
      </span>
    </span>
  );
}

/** The chips of the options that hold. */
function chipsOf(props: SpecimenComboboxBoxProps): ReactNode {
  const { holds, parts } = props;
  return (
    holds !== undefined && (
      <div className={parts.chipGroup} data-part="chip-group">
        {holds.map((says: string) => chipOf(parts, says))}
      </div>
    )
  );
}

/** The buttons at the end of the box: what clears a combobox of several values, and the arrow. */
function actionsOf(props: SpecimenComboboxBoxProps): ReactElement {
  const { holds, parts } = props;
  const cross = (
    <span className={parts.clearIcon} data-part="clear-icon">
      {lineIcon(CROSS, "")}
    </span>
  );
  return (
    <div className={parts.actions} data-part="actions">
      {holds !== undefined && (
        <span className={parts.clearTrigger} data-part="clear-trigger">
          {cross}
        </span>
      )}
      <span className={parts.trigger} data-part="trigger">
        <span className={parts.indicator} data-part="indicator">
          {lineIcon("m4 6 4 4 4-4", "")}
        </span>
      </span>
    </div>
  );
}

/** The box of a combobox that stands still: the chips it holds, what is typed, and the buttons at its end. */
function SpecimenComboboxBox(props: SpecimenComboboxBoxProps): ReactNode {
  const { parts, typed } = props;
  return (
    <div className={parts.control} data-part="control">
      <div className={parts.inputArea} data-part="input-area">
        {chipsOf(props)}
        <span className={parts.input} data-part="input" data-typed="">
          {typed}
        </span>
      </div>
      {actionsOf(props)}
    </div>
  );
}

export { SpecimenComboboxBox };
