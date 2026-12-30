"use client";

import type { ComboboxEntry, ComboboxOption } from "./combobox-option.ts";
import type { ReactElement, ReactNode } from "react";
import { Combobox as Ark } from "@ark-ui/react/combobox";
import { CREATE } from "./combobox-rows.ts";
import { ComboboxItem } from "./combobox-item.tsx";
import type { ComboboxView } from "./combobox-view.ts";
import { PlusIcon } from "#src/icons/plus.tsx";
import { Spinner } from "#src/spinner/spinner.tsx";
import { isGroup } from "#src/shared/option-groups.ts";
import { listId } from "./combobox-view.ts";

function itemOf(view: ComboboxView, option: ComboboxOption): ReactElement {
  return <ComboboxItem key={option.value} option={option} view={view} />;
}

/**
 * An entry of the list: an option, or a group of options under its
 * heading, which Ark UI names the group by. A group is told from another
 * by its first option, since no two options have one value.
 */
function entryOf(view: ComboboxView, entry: ComboboxEntry): ReactElement {
  const { classNames } = view;
  if (!isGroup(entry)) {
    return itemOf(view, entry);
  }
  return (
    <Ark.ItemGroup
      className={classNames.itemGroup}
      key={`group:${entry.options[0]?.value ?? ""}`}
    >
      <Ark.ItemGroupLabel className={classNames.itemGroupLabel}>
        {entry.label}
      </Ark.ItemGroupLabel>
      {entry.options.map((option: ComboboxOption) => itemOf(view, option))}
    </Ark.ItemGroup>
  );
}

/** The row at the end of the list that creates an option, when there is one. */
function createdRowOf(view: ComboboxView): ReactNode {
  const { classNames, state } = view;
  return (
    state.rows.created !== undefined && (
      <Ark.Item className={classNames.item} item={{ value: CREATE }}>
        <span className={classNames.itemIcon} data-part="item-icon">
          <PlusIcon />
        </span>
        <Ark.ItemText className={classNames.itemContent}>
          {state.rows.created}
        </Ark.ItemText>
      </Ark.Item>
    )
  );
}

/** The line that stands in the panel while the list holds no row: what is awaited, or that nothing was found. */
function emptyOf(view: ComboboxView): ReactNode {
  const { classNames, core, state } = view;
  const { emptyText, loadingText } = core.field;
  const loading = Boolean(loadingText);
  return (
    state.rows.count === 0 &&
    state.rows.created === undefined && (
      <div className={classNames.empty} data-part="empty">
        {loading && <Spinner />}
        {loading ? loadingText : emptyText}
      </div>
    )
  );
}

/**
 * What a ComboboxList takes: what the combobox is drawn from, and what
 * Ark UI hands its panel, its own attributes, its handlers and its ref.
 */
type ComboboxListProps = Readonly<Record<string, unknown>> & {
  readonly view: ComboboxView;
};

/** What Ark UI says of its panel that is said of the list inside it. */
const OF_THE_LIST: ReadonlySet<string> = new Set([
  "role",
  "aria-busy",
  "aria-labelledby",
  "aria-multiselectable",
]);

/** The attributes of `given` that are said of the list, or the others. */
function sharedOut(
  given: Readonly<Record<string, unknown>>,
  ofTheList: boolean,
): Readonly<Record<string, unknown>> {
  return Object.fromEntries(
    Object.entries(given).filter(
      ([name]: readonly [string, unknown]) =>
        OF_THE_LIST.has(name) === ofTheList,
    ),
  );
}

/**
 * The panel of a combobox, which scrolls, with its list, and the line
 * that stands for an empty one beside it. Ark UI makes the panel itself
 * the list, which may hold options alone: here the list is inside it, as
 * in Ark UI's next major version, with the role and the name of it.
 */
function ComboboxList(props: ComboboxListProps): ReactNode {
  const { view, ...given } = props;
  const { entries } = view.state.rows;
  return (
    <div {...sharedOut(given, false)}>
      <div {...sharedOut(given, true)} data-part="list" id={listId(view.id)}>
        {entries.map((entry: ComboboxEntry) => entryOf(view, entry))}
        {createdRowOf(view)}
      </div>
      {emptyOf(view)}
    </div>
  );
}

export { ComboboxList };
