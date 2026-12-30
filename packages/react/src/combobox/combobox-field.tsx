"use client";

import type { MouseEvent, ReactNode } from "react";
import { Combobox as Ark } from "@ark-ui/react/combobox";
import { ComboboxActions } from "./combobox-actions.tsx";
import { ComboboxChips } from "./combobox-chips.tsx";
import { ComboboxInput } from "./combobox-input.tsx";
import type { ComboboxOption } from "./combobox-option.ts";
import { ComboboxPanel } from "./combobox-panel.tsx";
import type { ComboboxView } from "./combobox-view.ts";
import { FieldWords } from "#src/shared/field-words.tsx";

/** The values that a form submits, each in a hidden input under the name of the combobox. */
function submittedOf(view: ComboboxView): ReactNode {
  const { disabled, name } = view.core.field;
  return (
    name !== undefined &&
    view.state.held.map((option: ComboboxOption) => (
      <input
        disabled={disabled}
        key={option.value}
        name={name}
        type="hidden"
        value={option.value}
      />
    ))
  );
}

/** The box of a combobox: the chips and the input, then the buttons. A press beside them all goes to the input, as in a text field. */
function controlOf(view: ComboboxView): ReactNode {
  const { classNames, input, state } = view;
  const single = view.core.removeLabel === undefined;

  function press(event: MouseEvent<HTMLElement>): void {
    const { target } = event;
    if (target instanceof Element && target.closest("button, input") === null) {
      input.current?.focus();
    }
  }

  return (
    <Ark.Control className={classNames.control} onClick={press}>
      <div className={classNames.inputArea} data-part="input-area">
        {single && !state.typing && state.held[0]?.icon}
        <ComboboxChips view={view} />
        <ComboboxInput view={view} />
      </div>
      <ComboboxActions view={view} />
    </Ark.Control>
  );
}

/**
 * What stands in the column of a combobox, as in that of a text field:
 * the label and the description, the box, and the error. The list is
 * rendered at the end of the page, while it is open.
 */
function ComboboxField(props: { readonly view: ComboboxView }): ReactNode {
  const { view } = props;
  const { classNames, core, id } = view;
  const { description, error, label } = core.field;
  return (
    <>
      <FieldWords
        classNames={classNames}
        description={description}
        error={error}
        id={id}
        label={<Ark.Label className={classNames.label}>{label}</Ark.Label>}
      >
        {controlOf(view)}
      </FieldWords>
      {submittedOf(view)}
      <ComboboxPanel view={view} />
    </>
  );
}

export { ComboboxField };
