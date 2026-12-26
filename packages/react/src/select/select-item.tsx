"use client";

import { Select as ArkSelect } from "@ark-ui/react/select";
import { CheckIcon } from "#src/shared/check-icon.tsx";
import type { ReactNode } from "react";
import type { SelectOption } from "./select-option.ts";

/** The classes of the parts of an option, as the select's recipe gives them. */
interface SelectItemClasses {
  readonly item: string;
  readonly itemText: string;
  readonly itemIndicator: string;
}

/** What a SelectItem takes: one option, and whether it is the selected one. */
interface SelectItemProps {
  readonly classNames: SelectItemClasses;
  readonly option: SelectOption;
  readonly selected: boolean;
}

/** The check mark at the end of the selected option. Ark UI draws its part as a `<div>`: here it is a `<span>`, beside text. */
function checkOf(className: string): ReactNode {
  return (
    <ArkSelect.ItemIndicator asChild className={className}>
      <span>
        <CheckIcon />
      </span>
    </ArkSelect.ItemIndicator>
  );
}

/**
 * One option of a Select: its icon, its label, and the check mark at its
 * end while it is the selected one. The check is in the DOM for that
 * option alone, and Ark UI finds the option by its `value`.
 */
function SelectItem(props: SelectItemProps): ReactNode {
  const { classNames, option } = props;
  return (
    <ArkSelect.Item
      className={classNames.item}
      item={{ disabled: option.disabled === true, value: option.value }}
    >
      {option.icon}
      <ArkSelect.ItemText className={classNames.itemText}>
        {option.label}
      </ArkSelect.ItemText>
      {props.selected && checkOf(classNames.itemIndicator)}
    </ArkSelect.Item>
  );
}

export { SelectItem };
