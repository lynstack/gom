import type { ReactNode, Ref } from "react";
import {
  describedBy,
  descriptionId,
  errorId,
  joinedIds,
  labelId,
} from "#src/shared/field-ids.ts";
import { CheckboxBox } from "#src/shared/checkbox-box.tsx";
import { CheckboxInput } from "#src/shared/checkbox-input.tsx";
import { ControlWords } from "#src/shared/control-words.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { checkboxRecipe } from "@lynstack/gom-core/checkbox";

/** What a group says of each checkbox that is one of its choices. */
interface OfTheGroup {
  /** The ids of the group's description and of its error, which describe each of its checkboxes too. */
  readonly describedBy: string | undefined;
  /** The group has an error: each of its checkboxes is invalid. */
  readonly invalid: boolean;
}

/** What a CheckboxLine takes: a checkbox alone, or one choice of a group, and what the group says of it. */
interface CheckboxLineProps {
  /**
   * The id of the checkbox, which the ids of its words are made from:
   * the app's own, or one that no other checkbox of the page has.
   */
  readonly id: string;
  readonly label: ReactNode;
  /** Left out by a choice of a group, whose label is always shown. */
  readonly labelHidden?: boolean | undefined;
  readonly description?: ReactNode;
  /** What is wrong with a checkbox that stands alone. A choice of a group has none: the group has it. */
  readonly error?: ReactNode;
  readonly checked: boolean | "indeterminate";
  /** Called with what a person chose. Not called while `busy` or `disabled`. */
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name: string | undefined;
  /** What a form sends for it while it is checked: the value of a choice of a group, or the browser's own word. */
  readonly value?: string;
  readonly required: boolean;
  readonly busy: boolean;
  readonly disabled: boolean | undefined;
  /** Classes for layout only, on the line. */
  readonly className?: string | undefined;
  /** The app's own ref, which is handed the input. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
  /** The app's own attributes, which the line of a checkbox that stands alone wears under its own. */
  readonly data?: DataAttributes;
  /** Left out by a checkbox that stands alone. */
  readonly group?: OfTheGroup;
  /**
   * The id of the input, where it is not `id`: the group's own, on the
   * checkbox that Tab reaches first.
   */
  readonly inputId?: string | undefined;
}

/**
 * One checkbox: a `<label>` around a native checkbox, the box that is
 * drawn for it, and its words. The input is named by the label alone,
 * and described by the description and the error, then by what
 * describes its group: the `<label>` is its own, so that a press
 * anywhere on the line is a press on it.
 */
function CheckboxLine(props: CheckboxLineProps): ReactNode {
  const { checked, description, error, group, id, inputId = id } = props;
  const described = Boolean(description);
  const invalid = Boolean(error);
  const mixed = checked === "indeterminate";
  const classNames = checkboxRecipe({
    classNames: { root: props.className },
    indeterminate: mixed,
    labelHidden: props.labelHidden,
  });
  return (
    <label
      {...props.data}
      className={classNames.root}
      data-part="root"
      htmlFor={inputId}
    >
      <CheckboxInput
        busy={props.busy}
        checked={checked}
        className={classNames.hiddenInput}
        describedBy={joinedIds(
          describedBy(id, description, error),
          group?.describedBy,
        )}
        disabled={props.disabled}
        id={inputId}
        invalid={invalid || group?.invalid === true}
        labelledBy={labelId(id)}
        name={props.name}
        onCheckedChange={(next: boolean) => {
          props.onCheckedChange(next);
        }}
        ref={props.ref}
        required={props.required}
        value={props.value}
      />
      <CheckboxBox classNames={classNames} mixed={mixed} />
      <ControlWords
        classNames={classNames}
        description={description}
        descriptionId={described ? descriptionId(id) : undefined}
        error={error}
        errorId={invalid ? errorId(id) : undefined}
        label={props.label}
        labelId={labelId(id)}
      />
    </label>
  );
}

export { CheckboxLine };
export type { OfTheGroup };
