"use client";

import type {
  RadioGroupOrientation,
  RadioGroupVariant,
} from "@lynstack/gom-core/radio-group";
import type { ReactNode, Ref } from "react";
import { describedBy, useControlId } from "#src/shared/field-ids.ts";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { GroupFieldset } from "#src/shared/group-fieldset.tsx";
import { RadioItem } from "./radio-item.tsx";
import type { RadioOption } from "./radio-option.ts";
import { choiceTeller } from "#src/shared/radio-value.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { radioGroupRecipe } from "@lynstack/gom-core/radio-group";
import { radioReached } from "#src/shared/reached.ts";

/** The props of a RadioGroup: its text, its options, and the selected value. */
interface RadioGroupProps<
  Value extends string = string,
> extends DataAttributes {
  /** The label of the group, shown above the options. It is the group's accessible name. */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It still names the group for screen
   * readers. Use it only where visible text already names the group: a
   * heading above it, or the title of its dialog. Pass that same text
   * as `label`.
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
   * The error message, shown below the options and read after the
   * description. Any rendered value marks the group invalid
   * (`aria-invalid`); `undefined`, `null`, `false` and `""` do not. It
   * is not announced when it appears.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The `value` of the selected option, or `undefined` while nothing is
   * selected yet. The group is controlled: it shows this value.
   */
  readonly value: Value | undefined;
  /**
   * Called with the `value` of the option the user selects, by a click
   * or with the arrow keys, so that your app updates `value`.
   */
  readonly onValueChange: (value: Value) => void;
  /** The options, in the order they are shown. */
  readonly options: readonly RadioOption<Value>[];
  /**
   * How an option looks: `list` is a circle with its text, `card` a
   * bordered box that is clickable as a whole.
   *
   * @default "list"
   */
  readonly variant?: RadioGroupVariant | undefined;
  /**
   * How the options are laid out: in a column, or in a row that wraps
   * when it does not fit.
   *
   * @default "vertical"
   */
  readonly orientation?: RadioGroupOrientation | undefined;
  /**
   * The name the selected value is submitted under in a form. Without
   * one, the group uses a generated name, which a natively submitted
   * form would submit too: pass a name in a form.
   */
  readonly name?: string | undefined;
  /**
   * The group needs a selection: the browser blocks form submission
   * while no option is selected, and shows its own validation message
   * at the first option. Screen readers announce the group as required;
   * nothing visible marks it. To show your own message, pass an
   * `error`.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * Disables the whole group, for options that are not available yet.
   * No option can be clicked or focused.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The `id` of the radio button that Tab reaches: the selected one, or
   * else the first that is not disabled. The ids of the group's text
   * and of each option are derived from it. Generated with `useId` when
   * omitted.
   */
  readonly id?: string | undefined;
  /**
   * The radio button that Tab reaches: the selected one, or else the
   * first that is not disabled. Use it to move focus to a group with an
   * error.
   */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * One choice out of a few, all visible, with the label and the
 * description of the group above the options and its error below them,
 * as a TextField has. The options are native radio buttons with one
 * name: Tab stops at the selected one, and the arrow keys move through
 * them and select as they go.
 */
function RadioGroup<Value extends string>(
  props: RadioGroupProps<Value>,
): ReactNode {
  const { onValueChange, options, required = false } = props;
  const id = useControlId(props.id);
  const reached = radioReached(options, props.value);
  const classNames = radioGroupRecipe({
    classNames: { root: props.className },
    labelHidden: props.labelHidden,
    orientation: props.orientation,
    variant: props.variant,
  });

  return (
    <GroupFieldset
      classNames={classNames}
      data={dataAttributesOf(props)}
      description={props.description}
      disabled={props.disabled ?? false}
      error={props.error}
      id={id}
      label={props.label}
      required={required}
      role="radiogroup"
    >
      <div className={classNames.list} data-part="list">
        {options.map((option: RadioOption<Value>, at: number) => (
          <RadioItem
            checked={option.value === props.value}
            classNames={classNames}
            describedBy={describedBy(id, props.description, props.error)}
            id={`${id}-${at}`}
            key={option.value}
            name={props.name ?? id}
            onChange={choiceTeller(options, onValueChange)}
            option={option}
            reached={option === reached ? { id, ref: props.ref } : undefined}
            required={required}
          />
        ))}
      </div>
    </GroupFieldset>
  );
}

export { RadioGroup };
export type { RadioGroupProps };
