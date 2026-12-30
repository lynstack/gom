"use client";

import { chipKeysOf, focusAfterRemoval } from "./chip-keys.ts";
import { CloseIcon } from "#src/shared/close-icon.tsx";
import type { ComboboxOption } from "./combobox-option.ts";
import type { ComboboxView } from "./combobox-view.ts";
import type { ReactNode } from "react";

/** What a ComboboxChip takes: the option it stands for, and the name of the button that removes it. */
interface ComboboxChipProps {
  readonly option: ComboboxOption;
  readonly removeLabel: string;
  readonly view: ComboboxView;
}

/**
 * The button that removes the option of a chip. Tab passes it over: the
 * arrow keys reach it from the input.
 */
function deleteOf(props: ComboboxChipProps): ReactNode {
  const { option, view } = props;
  const { classNames, core, input } = view;
  const { busy = false, disabled = false } = core.field;

  function remove(button: Element): void {
    if (!busy) {
      focusAfterRemoval(button, input);
      core.onValues(
        core.values.filter((value: string) => value !== option.value),
      );
    }
  }

  return (
    <button
      aria-disabled={busy ? true : undefined}
      aria-label={props.removeLabel}
      className={classNames.chipDeleteTrigger}
      data-part="chip-delete-trigger"
      disabled={disabled}
      onClick={(event: { readonly currentTarget: Element }) => {
        remove(event.currentTarget);
      }}
      onKeyDown={chipKeysOf(input, remove)}
      tabIndex={-1}
      type="button"
    >
      <CloseIcon
        className={classNames.chipDeleteIcon}
        data-part="chip-delete-icon"
      />
    </button>
  );
}

/** One selected option of a MultiCombobox: its icon, its label, and the button that removes it. */
function ComboboxChip(props: ComboboxChipProps): ReactNode {
  const { option, view } = props;
  const { classNames } = view;
  return (
    <li className={classNames.chip} data-part="chip">
      {option.icon}
      <span className={classNames.chipText} data-part="chip-text">
        {option.label}
      </span>
      {deleteOf(props)}
    </li>
  );
}

export { ComboboxChip };
