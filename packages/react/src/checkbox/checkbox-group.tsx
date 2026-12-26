"use client";

import type { Dispatch, ReactNode, Ref } from "react";
import { describedBy, useControlId } from "#src/shared/field-ids.ts";
import { CheckboxLine } from "./checkbox-line.tsx";
import type { CheckboxOption } from "./checkbox-option.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { GroupFieldset } from "#src/shared/group-fieldset.tsx";
import type { OfTheGroup } from "./checkbox-line.tsx";
import { checkboxGroupRecipe } from "@lynstack/gom-core/checkbox";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { firstReached } from "#src/shared/reached.ts";

/** The props of a CheckboxGroup: its text, its options, and the values that are checked. */
interface CheckboxGroupProps<
  Value extends string = string,
> extends DataAttributes {
  /**
   * The label of the group, shown above the checkboxes. It is the
   * group's accessible name.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It still names the group for screen
   * readers. Use it only where visible text already names the group: a
   * heading above it, or the checkbox that selects all of it. Pass that
   * same text as `label`.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text, shown below the label. Screen readers read it after the
   * name.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message, shown below the checkboxes and read after the
   * description. Any rendered value marks every checkbox of the group
   * invalid (`aria-invalid`); `undefined`, `null`, `false` and `""` do
   * not. It is not announced when it appears.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The `value` of each option that is checked, and an empty array when
   * none is. The group is controlled: it shows this value.
   */
  readonly value: readonly Value[];
  /**
   * Called with the new array when the user checks or clears an option,
   * in the order of `options`, so that your app updates `value`. The
   * array is a new, mutable one, so a `useState<Value[]>` setter fits as
   * it is. Not called while `busy` or `disabled`.
   */
  readonly onValueChange: Dispatch<Value[]>;
  /** The options, in the order they are shown. */
  readonly options: readonly CheckboxOption<Value>[];
  /**
   * The name each checked option is submitted under in a form, with the
   * option's `value`. Without a name, a form submits nothing for the
   * group.
   */
  readonly name?: string | undefined;
  /**
   * At least one option must be checked: the browser blocks form
   * submission while none is, and shows its own validation message at
   * the first option. To show your own message, pass an `error`.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * The loading state: the change is being saved. Each checkbox ignores
   * clicks and Space and is exposed as `aria-disabled`, and the one
   * that has focus keeps it.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * Disables the whole group, for options that are not available yet.
   * No checkbox can be clicked or focused. For a change that is being
   * saved, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The `id` of the `<input>` of the first option that is not disabled.
   * The ids of the group's text and of each option are derived from it.
   * Generated with `useId` when omitted.
   */
  readonly id?: string | undefined;
  /**
   * The `<input>` of the first option that is not disabled, which is
   * where Tab enters the group. Use it to move focus to a group with an
   * error.
   */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * The values of `options` that `checked` holds, in the order of the
 * options, whatever the order they were checked in.
 */
function inOrder<Value extends string>(
  options: readonly CheckboxOption<Value>[],
  checked: readonly Value[],
): Value[] {
  return options
    .map((option: CheckboxOption<Value>) => option.value)
    .filter((one: Value) => checked.includes(one));
}

/** The values that `checked` holds once the choice `told` is checked, when it `holds`, or cleared. */
function withChoice<Value extends string>(
  checked: readonly Value[],
  told: Value,
  holds: boolean,
): readonly Value[] {
  const others = checked.filter((one: Value) => one !== told);
  return holds ? [...others, told] : others;
}

/**
 * Whether each checkbox of a group is required. The browser requires
 * one checkbox, never one of several: each is required until one is
 * checked.
 */
function eachIsRequired(
  required: boolean | undefined,
  checked: readonly string[],
): boolean {
  return required === true && checked.length === 0;
}

/**
 * What the group `id` says of each of its checkboxes: what describes
 * the group describes each of them too, and its error makes each
 * invalid.
 */
function ofTheGroup(
  id: string,
  description: ReactNode,
  error: ReactNode,
): OfTheGroup {
  return {
    describedBy: describedBy(id, description, error),
    invalid: Boolean(error),
  };
}

/**
 * Several options under one label, each checked or not independently,
 * with the label and the description of the group above the checkboxes
 * and its error below them, as a TextField has. Each checkbox is a Tab
 * stop, and Space toggles it.
 */
function CheckboxGroup<Value extends string>(
  props: CheckboxGroupProps<Value>,
): ReactNode {
  const { busy = false, error, onValueChange, options, value } = props;
  const id = useControlId(props.id);
  const reached = firstReached(options);
  const classNames = checkboxGroupRecipe({
    classNames: { root: props.className },
    labelHidden: props.labelHidden,
  });
  const required = eachIsRequired(props.required, inOrder(options, value));
  const group = ofTheGroup(id, props.description, error);

  return (
    <GroupFieldset
      busy={busy}
      classNames={classNames}
      data={dataAttributesOf(props)}
      description={props.description}
      disabled={props.disabled ?? false}
      error={error}
      id={id}
      label={props.label}
    >
      <div className={classNames.list} data-part="list">
        {options.map((option: CheckboxOption<Value>, at: number) => (
          <CheckboxLine
            busy={busy}
            checked={value.includes(option.value)}
            description={option.description}
            disabled={option.disabled}
            group={group}
            id={`${id}-${at}`}
            inputId={option === reached ? id : undefined}
            key={option.value}
            label={option.label}
            name={props.name}
            onCheckedChange={(holds: boolean) => {
              const next = withChoice(value, option.value, holds);
              onValueChange(inOrder(options, next));
            }}
            ref={option === reached ? props.ref : undefined}
            required={required}
            value={option.value}
          />
        ))}
      </div>
    </GroupFieldset>
  );
}

export { CheckboxGroup };
export type { CheckboxGroupProps };
