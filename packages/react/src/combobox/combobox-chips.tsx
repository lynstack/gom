"use client";

import type { ReactElement, ReactNode } from "react";
import { ComboboxChip } from "./combobox-chip.tsx";
import type { ComboboxOption } from "./combobox-option.ts";
import type { ComboboxView } from "./combobox-view.ts";
import { labelId } from "#src/shared/field-ids.ts";

/** The selected options of a MultiCombobox, each a chip before the input, in the order they were selected. */
function ComboboxChips(props: { readonly view: ComboboxView }): ReactNode {
  const { view } = props;
  const { classNames, core, id, state } = view;
  const { removeLabel } = core;
  if (removeLabel === undefined || state.held.length === 0) {
    return undefined;
  }
  return (
    <ul
      aria-labelledby={labelId(id)}
      className={classNames.chipGroup}
      data-part="chip-group"
    >
      {state.held.map((option: ComboboxOption): ReactElement => (
        <ComboboxChip
          key={option.value}
          option={option}
          removeLabel={removeLabel(option.label)}
          view={view}
        />
      ))}
    </ul>
  );
}

export { ComboboxChips };
