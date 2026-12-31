"use client";

import { Combobox as Ark } from "@ark-ui/react/combobox";
import { CheckIcon } from "#src/shared/check-icon.tsx";
import type { ComboboxOption } from "./combobox-option.ts";
import type { ComboboxView } from "./combobox-view.ts";
import { MatchedText } from "#src/shared/matched-text.tsx";
import type { ReactNode } from "react";

/** The label of an option, with what the user typed marked in it. */
function labelOf(
  { classNames, state }: ComboboxView,
  label: string,
): ReactNode {
  return (
    <Ark.ItemText className={classNames.itemText}>
      <MatchedText
        className={classNames.itemMatch}
        query={state.query}
        text={label}
      />
    </Ark.ItemText>
  );
}

/** The check mark at the end of a selected option. Ark UI draws its part as a `<div>`: here it is a `<span>`, beside text. */
function checkOf(className: string): ReactNode {
  return (
    <Ark.ItemIndicator asChild className={className}>
      <span>
        <CheckIcon />
      </span>
    </Ark.ItemIndicator>
  );
}

/**
 * One option of a combobox: its icon, its label with its description
 * under it, and the check mark at its end while it is selected.
 */
function ComboboxItem(props: {
  readonly option: ComboboxOption;
  readonly view: ComboboxView;
}): ReactNode {
  const { option, view } = props;
  const { classNames, core } = view;
  return (
    <Ark.Item
      className={classNames.item}
      item={{ disabled: option.disabled === true, value: option.value }}
    >
      {option.icon}
      <span className={classNames.itemContent} data-part="item-content">
        {labelOf(view, option.label)}
        {Boolean(option.description) && (
          <span
            className={classNames.itemDescription}
            data-part="item-description"
          >
            {option.description}
          </span>
        )}
      </span>
      {core.values.includes(option.value) && checkOf(classNames.itemIndicator)}
    </Ark.Item>
  );
}

export { ComboboxItem };
