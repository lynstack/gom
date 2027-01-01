"use client";

import { NoticeRow, retryOf } from "./notice-row.tsx";
import type { ReactNode } from "react";
import type { TableModel } from "./table-model.ts";
import { WaitingRows } from "./waiting-rows.tsx";

/** What the body of a table holds until there are rows to draw, or where there are none. */
function bodyOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  rows: ReactNode,
): ReactNode {
  const { answer, props } = model;
  if (answer === "loading") {
    return <WaitingRows model={model} />;
  }
  if (answer === "failed") {
    return (
      <NoticeRow model={model} title={props.words.failed}>
        {props.error}
        {retryOf(model)}
      </NoticeRow>
    );
  }
  return answer === "none" ? (
    <NoticeRow model={model}>{props.empty}</NoticeRow>
  ) : (
    rows
  );
}

export { bodyOf };
