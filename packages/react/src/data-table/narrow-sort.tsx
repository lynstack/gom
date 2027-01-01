"use client";

import type { ReactElement, ReactNode } from "react";
import { directionFrom, directionOf } from "./sorting.ts";
import { Button } from "#src/button/button.tsx";
import type { DataTableColumn } from "./data-table-props.ts";
import { Menu } from "#src/menu/menu.tsx";
import { MenuRadioGroup } from "#src/menu/menu-radio-group.tsx";
import { MenuRadioItem } from "#src/menu/menu-radio-item.tsx";
import { SortIcon } from "./sort-icon.tsx";
import type { TableModel } from "./table-model.ts";
import { changeQuery } from "@lynstack/gom-core/data-table";

/** The two orders of a column, as choices. */
function ordersOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  column: DataTableColumn<Row>,
): ReactNode {
  const { onQueryChange, query } = model.props;
  return column.sort === undefined ? undefined : (
    <MenuRadioGroup
      key={column.id}
      label={column.header}
      onValueChange={(value: string) => {
        const sort = { column: column.id, direction: directionFrom(value) };
        onQueryChange(changeQuery(query, { sort }));
      }}
      value={directionOf(query, column.id) ?? ""}
    >
      <MenuRadioItem value="ascending">{column.sort.ascending}</MenuRadioItem>
      <MenuRadioItem value="descending">{column.sort.descending}</MenuRadioItem>
    </MenuRadioGroup>
  );
}

/** The button that opens the orders. It says which column sorts the rows, once one does. */
function triggerOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactElement {
  const { classNames, props } = model;
  const { columns, query, words } = props;
  const sorted = columns.find(
    (one: DataTableColumn<Row>) => one.id === query.sort?.column,
  );
  return (
    <Button size="compact" variant="secondary">
      <SortIcon
        className={classNames.sortIcon}
        direction={query.sort?.direction}
      />
      <span className={classNames.headText}>
        {sorted?.header ?? words.sort}
      </span>
    </Button>
  );
}

/** The button that sorts a narrow table, whose headers are not there to press. */
function NarrowSort<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { model } = props;
  const { columns } = model.props;
  return columns.some((one: DataTableColumn<Row>) => one.sort !== undefined) ? (
    <div className={model.classNames.narrowSort} data-part="narrow-sort">
      <Menu trigger={triggerOf(model)}>
        {columns.map((one: DataTableColumn<Row>): ReactNode =>
          ordersOf(model, one),
        )}
      </Menu>
    </div>
  ) : undefined;
}

export { NarrowSort };
