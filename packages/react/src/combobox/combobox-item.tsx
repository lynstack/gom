"use client";

import { Combobox as Ark } from "@ark-ui/react/combobox";
import { CheckIcon } from "#src/shared/check-icon.tsx";
import type { ComboboxOption } from "./combobox-option.ts";
import type { ComboboxView } from "./combobox-view.ts";
import type { LabelPart } from "./combobox-match.ts";
import type { ReactNode } from "react";
import { partsOf } from "./combobox-match.ts";

/** The label of an option, with what the user typed marked in it. */
function labelOf(label: string, query: string, className: string): ReactNode {
  return partsOf(label, query).map((part: LabelPart) =>
    part.matched ? (
      <mark className={className} data-part="item-match" key={part.at}>
        {part.text}
      </mark>
    ) : (
      part.text
    ),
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
  const { classNames, core, state } = view;
  return (
    <Ark.Item
      className={classNames.item}
      item={{ disabled: option.disabled === true, value: option.value }}
    >
      {option.icon}
      <span className={classNames.itemContent} data-part="item-content">
        <Ark.ItemText className={classNames.itemText}>
          {labelOf(option.label, state.query, classNames.itemMatch)}
        </Ark.ItemText>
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
