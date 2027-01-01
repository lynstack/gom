"use client";

import type { ReactElement, ReactNode } from "react";
import type { SelectEntry, SelectOption } from "./select-option.ts";
import { Select as ArkSelect } from "@ark-ui/react/select";
import { Portal } from "@ark-ui/react/portal";
import { SelectItem } from "./select-item.tsx";
import type { SelectPart } from "@lynstack/gom-core/select";
import { isGroup } from "#src/shared/option-groups.ts";

/** The classes of each part of a select, as its recipe returns them. */
type ClassNames = Readonly<Record<SelectPart, string>>;

/** What a SelectList takes: the options, and the `value` of the selected one. */
interface SelectListProps {
  /** Whether a pointer opened the list, and no key has been pressed since: the option with the focus then has no ring. */
  readonly byPointer: boolean;
  readonly classNames: ClassNames;
  readonly entries: readonly SelectEntry[];
  /** Called when a key is pressed in the list. */
  readonly onKey: () => void;
  readonly selected: string | undefined;
}

/** One option, as an item of the list. */
function itemOf(props: SelectListProps, option: SelectOption): ReactElement {
  return (
    <SelectItem
      classNames={props.classNames}
      key={option.value}
      option={option}
      selected={option.value === props.selected}
    />
  );
}

/**
 * An entry of the list: an option, or a group of options under its
 * heading, which Ark UI names the group by. A group is told from another
 * by its first option, since no two options have one value.
 */
function entryOf(props: SelectListProps, entry: SelectEntry): ReactElement {
  const { classNames } = props;
  if (!isGroup(entry)) {
    return itemOf(props, entry);
  }
  return (
    <ArkSelect.ItemGroup
      className={classNames.itemGroup}
      key={`group:${entry.options[0]?.value ?? ""}`}
    >
      <ArkSelect.ItemGroupLabel className={classNames.itemGroupLabel}>
        {entry.label}
      </ArkSelect.ItemGroupLabel>
      {entry.options.map((option: SelectOption) => itemOf(props, option))}
    </ArkSelect.ItemGroup>
  );
}

/** The list itself, which takes the focus while it is open. */
function contentOf(props: SelectListProps): ReactElement {
  return (
    <ArkSelect.Content
      className={props.classNames.content}
      data-by-pointer={props.byPointer ? true : undefined}
      onKeyDown={props.onKey}
    >
      {props.entries.map((entry: SelectEntry) => entryOf(props, entry))}
    </ArkSelect.Content>
  );
}

/**
 * The list of a Select where the screen places it, at the end of the
 * page, while it is open: under its trigger, or above it where there is
 * no room.
 */
function SelectList(props: SelectListProps): ReactNode {
  return (
    <Portal>
      <ArkSelect.Positioner className={props.classNames.positioner}>
        {contentOf(props)}
      </ArkSelect.Positioner>
    </Portal>
  );
}

export { SelectList };
