import type { ShownColumn, ShownColumns } from "./shown-columns.ts";
import type { Classes } from "./table-model.ts";
import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";

/** What the cell of `column` holds of `row`: what the app draws, or else the value itself. */
function contentOf<Row>({ column }: ShownColumn<Row>, row: Row): ReactNode {
  return column.cell === undefined ? column.value(row) : column.cell(row);
}

/** What fills the cells of a row. */
interface Filling<Row> {
  /** What the cell of a column holds. */
  readonly contentFor: (column: ShownColumn<Row>) => ReactNode;
  /** Whether the title names the row: it holds no words while the row is awaited. */
  readonly named: boolean;
}

/** The cell of a column, filled by `filling`. */
function cellOf<Row>(
  shown: ShownColumn<Row>,
  classNames: Classes,
  filling: Filling<Row>,
): ReactNode {
  const { column, place } = shown;
  const content = filling.contentFor(shown);
  const rest = {
    ...place,
    className: classNames.cell,
    "data-label": column.header,
    "data-part": "cell",
  };
  return column.narrow === "title" && filling.named ? (
    <th {...ROLES.rowHeader} {...rest} key={column.id}>
      {content}
    </th>
  ) : (
    <td {...ROLES.cell} {...rest} key={column.id}>
      {content}
    </td>
  );
}

/**
 * The cells of a row, one for each shown column, with the empty one among
 * them where the user chooses the widths.
 */
function cellsOf<Row>(
  shown: ShownColumns<Row>,
  classNames: Classes,
  filling: Filling<Row>,
): ReactNode {
  const cellFor = (one: ShownColumn<Row>): ReactNode =>
    cellOf(one, classNames, filling);
  return (
    <>
      {shown.before.map((one: ShownColumn<Row>): ReactNode => cellFor(one))}
      {shown.filled ? (
        <td
          aria-hidden="true"
          className={`${classNames.filler} ${classNames.cell}`}
          data-part="filler"
          data-place="filler"
        />
      ) : undefined}
      {shown.after.map((one: ShownColumn<Row>): ReactNode => cellFor(one))}
    </>
  );
}

export { cellsOf, contentOf };
