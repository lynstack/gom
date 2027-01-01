"use client";

import { Button } from "#src/button/button.tsx";
import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import type { TableModel } from "./table-model.ts";
import { cellsInRow } from "./shown-columns.ts";

/** The button that asks again, where the app can. */
function retryOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { busy, onRetry, words } = model.props;
  return onRetry === undefined ? undefined : (
    <Button busy={busy} onClick={onRetry} size="sm" variant="outline">
      {words.retry}
    </Button>
  );
}

/** A row that holds `children` and nothing else, from edge to edge, as wide as what shows of the table. */
function NoticeRow<Row, Filters extends object>(props: {
  readonly children: ReactNode;
  readonly model: TableModel<Row, Filters>;
  readonly title?: string | undefined;
}): ReactNode {
  const { model, title } = props;
  const { classNames } = model;
  const words = (
    <div className={classNames.notice} data-part="notice">
      {title === undefined ? undefined : (
        <strong className={classNames.noticeTitle} data-part="notice-title">
          {title}
        </strong>
      )}
      {props.children}
    </div>
  );
  return (
    <tr {...ROLES.row}>
      <td
        {...ROLES.cell}
        className={classNames.noticeCell}
        colSpan={cellsInRow(model.shown)}
        data-part="notice-cell"
      >
        {words}
      </td>
    </tr>
  );
}

export { NoticeRow, retryOf };
