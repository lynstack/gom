"use client";

import { Button } from "#src/button/button.tsx";
import { ROLES } from "#src/data-table/roles.ts";
import type { ReactNode } from "react";
import { Spinner } from "#src/spinner/spinner.tsx";
import type { VirtualRowsProps } from "./use-rows-in-sight.ts";
import { cellsInRow } from "#src/data-table/shown-columns.ts";

/** What a MoreRow takes: the table, and how its row is measured. */
interface MoreRowProps<Row, Filters extends object> extends VirtualRowsProps<
  Row,
  Filters
> {
  readonly index: number;
  readonly measure: (row: Element | null) => void;
}

/** What the row says: that more rows are on their way, or that they failed, with a button that asks again. */
function wordsOf<Row, Filters extends object>({
  table,
}: VirtualRowsProps<Row, Filters>): ReactNode {
  const { more, onMore, words } = table;
  return more === "failed" ? (
    <>
      {words.moreFailed}
      <Button onClick={onMore} size="sm" variant="outline">
        {words.retry}
      </Button>
    </>
  ) : (
    <>
      <Spinner size="sm" />
      {words.loadingMore}
    </>
  );
}

/** The row after the last one, while there are more. */
function MoreRow<Row, Filters extends object>(
  props: MoreRowProps<Row, Filters>,
): ReactNode {
  const { index, measure, model } = props;
  const { classNames, shown } = model;
  return (
    <tr {...ROLES.row} data-index={index} ref={measure}>
      <td
        {...ROLES.cell}
        className={classNames.noticeCell}
        colSpan={cellsInRow(shown)}
        data-part="notice-cell"
      >
        <div className={classNames.more} data-part="more">
          {wordsOf(props)}
        </div>
      </td>
    </tr>
  );
}

export { MoreRow };
