"use client";

import type { Classes, TableModel } from "./table-model.ts";
import { cellsOf, contentOf } from "./cells.tsx";
import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import { RowButton } from "./row-button.tsx";
import { RowCheck } from "./row-check.tsx";
import type { ShownColumn } from "./shown-columns.ts";
import { useMemo } from "react";

/** What a TableRow takes: the table, the row, and where it stands. */
interface DataRowProps<Row, Filters extends object> {
  /** Its place among the rows that are shown. */
  readonly index: number;
  /** Measures its height, where only the rows in sight are drawn. */
  readonly measure?: ((row: Element | null) => void) | undefined;
  readonly model: TableModel<Row, Filters>;
  /** Its place among all the rows of the table, the header being the first. */
  readonly position: number;
  readonly row: Row;
}

/** The cell that holds the checkbox of a row, and the one that holds its menu. */
function besideOf(
  place: object | undefined,
  classNames: Classes,
  content: ReactNode,
): ReactNode {
  return place === undefined ? undefined : (
    <td {...ROLES.cell} {...place} className={classNames.cell} data-part="cell">
      {content}
    </td>
  );
}

/** The cells of the columns of `row`, which are drawn again only for another row or other columns. */
function useCells<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  row: Row,
): ReactNode {
  const { classNames, shown } = model;
  return useMemo(
    (): ReactNode =>
      cellsOf(shown, classNames, {
        contentFor: (one: ShownColumn<Row>): ReactNode => contentOf(one, row),
        named: true,
      }),
    [classNames, row, shown],
  );
}

/** The checkbox of a row, drawn again only once it is checked or cleared. */
function useCheck<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  id: string,
  name: string,
): ReactNode {
  const { classNames, props, selecting, shown } = model;
  const { select } = selecting;
  const checked = selecting.isSelected(id);
  const label = props.words.selectRow(name);
  return useMemo(
    (): ReactNode =>
      besideOf(
        shown.select,
        classNames,
        <RowCheck
          checked={checked}
          classNames={classNames}
          label={label}
          onCheckedChange={(to: boolean, withShift: boolean) => {
            select(id, to, withShift);
          }}
        />,
      ),
    [checked, classNames, id, label, select, shown.select],
  );
}

/** The button of the menu of a row. */
function useActions<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  at: { readonly id: string; readonly index: number; readonly name: string },
): ReactNode {
  const { classNames, menu, props, shown } = model;
  const { toggle } = menu;
  const { id, index, name } = at;
  // An id of the page holds no space, which an id of the app may.
  const button = `${model.id}-row-${encodeURIComponent(id)}`;
  const label = props.words.rowActions(name);
  const open = menu.open && menu.target?.button === button;
  return useMemo(
    (): ReactNode =>
      besideOf(
        shown.actions,
        classNames,
        <RowButton
          label={label}
          onPress={toggle}
          open={open}
          target={{ button, index, key: id, kind: "row" }}
        />,
      ),
    [button, classNames, id, index, label, open, shown.actions, toggle],
  );
}

/**
 * A row. What it holds is drawn again only where it changed, so that a
 * press on one checkbox of a hundred rows costs one row.
 */
function TableRow<Row, Filters extends object>(
  props: DataRowProps<Row, Filters>,
): ReactNode {
  const { index, model, row } = props;
  const id = model.ids[index] ?? "";
  const name = model.props.rowName(row);
  const check = useCheck(model, id, name);
  const cells = useCells(model, row);
  const actions = useActions(model, { id, index, name });
  return (
    <tr
      {...ROLES.row}
      aria-rowindex={props.position}
      className={model.classNames.row}
      data-index={index}
      data-part="row"
      data-selected={model.selecting.isSelected(id) ? true : undefined}
      ref={props.measure}
    >
      {check}
      {cells}
      {actions}
    </tr>
  );
}

export { TableRow };
