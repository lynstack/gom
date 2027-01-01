"use client";

import type { ReactNode, Ref } from "react";
import type { SelectOption, SelectOptionGroup } from "./select-option.ts";
import { labelId, useControlId } from "#src/shared/field-ids.ts";
import { Select as ArkSelect } from "@ark-ui/react/select";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { SelectField } from "./select-field.tsx";
import type { SelectSize } from "@lynstack/gom-core/select";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { selectRecipe } from "@lynstack/gom-core/select";
import { useSelectState } from "./select-state.ts";

/** The props of a Select: its text, its options, and the selected value. */
interface SelectProps<Value extends string = string> extends DataAttributes {
  /**
   * The label: the accessible name of the select, and the visible text
   * above it. A click on it moves focus to the trigger, and does not
   * open the list.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * select. Use it only where visible text already names the select: a
   * heading above it, the header of its column. Pass that same text as
   * `label`.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text, shown under the label. A screen reader reads it after the
   * name, through `aria-describedby`.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message, shown under the trigger and read after the
   * description. Any truthy value marks the select invalid
   * (`aria-invalid="true"`); `undefined`, `null`, `false` and `""` do
   * not. It is not announced when it appears: move focus to the trigger
   * for it to be read.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The `value` of the selected option, or `undefined` while nothing is
   * selected yet. The select is controlled: it shows this value.
   */
  readonly value: Value | undefined;
  /**
   * Called with the `value` of the option the user selects, so that your
   * app updates `value`. It is not called while the select is `disabled`
   * or in the loading state (`busy`).
   */
  readonly onValueChange: (value: Value) => void;
  /**
   * The options, in the order they are shown: each an option, or a group
   * of options under a heading.
   */
  readonly options: readonly (SelectOption<Value> | SelectOptionGroup<Value>)[];
  /**
   * The text the trigger shows while nothing is selected: what to
   * select, never the label. Without it the trigger is empty.
   */
  readonly placeholder?: string | undefined;
  /**
   * The name the selected value is submitted under in a form. Without
   * one, a natively submitted form submits nothing for the select.
   */
  readonly name?: string | undefined;
  /**
   * The select needs a selection: screen readers announce it as
   * required, and the browser blocks form submission while nothing is
   * selected. Nothing visible marks it: write it in the label. To show
   * your own message, pass an `error`.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * The height of the trigger: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a Button of the same size.
   * The list is the same at both.
   * On touch screens (`pointer: coarse`) both are 44 px tall.
   *
   * @default "md"
   */
  readonly size?: SelectSize | undefined;
  /**
   * The loading state: the options are being fetched, or the selection
   * is being saved. The trigger ignores a click and the keyboard, is
   * exposed as `aria-disabled`, and shows a spinner where its arrow was.
   * It keeps focus, and a form still submits its value.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * Disables the select, for one with nothing to select yet. The trigger
   * cannot be clicked or focused, and a form submits nothing for it. For
   * work in progress, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The `id` of the trigger. The ids of the label, of the description
   * and of the error derive from it, with the suffixes `-label`,
   * `-description` and `-error`. Generated with `useId` when omitted.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the trigger, a `<button>`. Use it to move focus to a select
   * with an error.
   */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** The distance of the list from its trigger, in px. */
const GAP = 4;

/**
 * One choice out of a list too long to keep visible, with its label and
 * its description above the trigger and its error message under it, as
 * a TextField has. The trigger shows the selected option, and opens the
 * list under it; the list closes on a selection, with Escape and with a
 * click outside it, and focus then returns to the trigger. The list is
 * in the DOM only while it is open. A native `<select>`, hidden, holds
 * the value for a form. While it is disabled or in the loading state the
 * whole select is dimmed, and its root says so (`aria-disabled`), for
 * what reads the page and measures the contrast of its text.
 */
function Select<Value extends string>(props: SelectProps<Value>): ReactNode {
  const { busy = false, disabled = false, error } = props;
  const id = useControlId(props.id);
  const { collection, held, tell } = useSelectState(
    props.options,
    props.value,
    props.onValueChange,
  );
  const classNames = selectRecipe({
    classNames: { root: props.className },
    labelHidden: props.labelHidden,
    size: props.size,
  });

  return (
    <ArkSelect.Root
      aria-disabled={busy || disabled ? true : undefined}
      asChild
      className={classNames.root}
      collection={collection}
      disabled={disabled}
      ids={{ label: labelId(id), trigger: id }}
      invalid={Boolean(error)}
      lazyMount
      name={props.name}
      onValueChange={tell}
      positioning={{ gutter: GAP, placement: "bottom-start" }}
      readOnly={busy}
      required={props.required}
      unmountOnExit
      value={held === undefined ? [] : [held.value]}
    >
      <PartRoot app={dataAttributesOf(props)}>
        <SelectField
          busy={busy}
          classNames={classNames}
          description={props.description}
          entries={props.options}
          error={error}
          held={held}
          id={id}
          label={props.label}
          placeholder={props.placeholder}
          triggerRef={props.ref}
        />
      </PartRoot>
    </ArkSelect.Root>
  );
}

export { Select };
export type { SelectProps };
