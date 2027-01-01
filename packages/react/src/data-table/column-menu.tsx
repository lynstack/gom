"use client";

import type { DataTableSide } from "@lynstack/gom-core/data-table";
import { MEASURES } from "@lynstack/gom-core/data-table";
import { MenuItem } from "#src/menu/menu-item.tsx";
import { MenuRadioGroup } from "#src/menu/menu-radio-group.tsx";
import { MenuRadioItem } from "#src/menu/menu-radio-item.tsx";
import { MenuSeparator } from "#src/menu/menu-separator.tsx";
import type { ReactNode } from "react";
import type { ShownColumn } from "./shown-columns.ts";
import type { TableModel } from "./table-model.ts";

/** What a ColumnMenu takes: the table, and the column that the menu is of. */
interface ColumnMenuProps<Row, Filters extends object> {
  readonly model: TableModel<Row, Filters>;
  readonly shown: ShownColumn<Row>;
}

/** `value` of a choice as a side of the table, or none. */
function sideFrom(value: string): DataTableSide | undefined {
  return value === "start" || value === "end" ? value : undefined;
}

/** The sides that a column can be pinned to. */
function pinsOf<Row, Filters extends object>(
  props: ColumnMenuProps<Row, Filters>,
): ReactNode {
  const { model, shown } = props;
  const { words } = model.props;
  return (
    <MenuRadioGroup
      label={words.pin}
      onValueChange={(value: string) => {
        model.arranging.pin(shown, sideFrom(value));
      }}
      value={shown.placed.side ?? "none"}
    >
      <MenuRadioItem value="start">{words.pinStart}</MenuRadioItem>
      <MenuRadioItem value="end">{words.pinEnd}</MenuRadioItem>
      <MenuRadioItem value="none">{words.pinNone}</MenuRadioItem>
    </MenuRadioGroup>
  );
}

/** What hides the column, unless it is the title, which names the rows. */
function hideOf<Row, Filters extends object>(
  props: ColumnMenuProps<Row, Filters>,
): ReactNode {
  const { model, shown } = props;
  return shown.column.narrow === "title" ? undefined : (
    <>
      <MenuSeparator />
      <MenuItem
        onSelect={() => {
          model.arranging.hide(shown);
        }}
      >
        {model.props.words.hide}
      </MenuItem>
    </>
  );
}

/** The items of the menu of a column: where it is pinned, how wide it is, and what hides it. */
function ColumnMenu<Row, Filters extends object>(
  props: ColumnMenuProps<Row, Filters>,
): ReactNode {
  const { model, shown } = props;
  const { arranging, props: table } = model;
  return (
    <>
      {pinsOf(props)}
      <MenuSeparator />
      <MenuItem
        onSelect={() => {
          arranging.widen(shown, MEASURES.step);
        }}
      >
        {table.words.wider}
      </MenuItem>
      <MenuItem
        onSelect={() => {
          arranging.widen(shown, -MEASURES.step);
        }}
      >
        {table.words.narrower}
      </MenuItem>
      <MenuItem
        onSelect={() => {
          arranging.fit(shown);
        }}
      >
        {table.words.fit}
      </MenuItem>
      {hideOf(props)}
    </>
  );
}

export { ColumnMenu };
