import type { TableInput } from "./data-table-props.ts";

/**
 * What stands in the body of a table: placeholders, rows, or a notice
 * that they failed to load, that none match, or that the page is past the
 * last one.
 */
type Answer = "failed" | "gone" | "loading" | "none" | "rows";

/** What the rows, the error and the page of `props` come to. */
function answerOf<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
): Answer {
  const { error, query, rows } = props;
  const wrong = Boolean(error);
  if (rows === undefined) {
    return wrong ? "failed" : "loading";
  }
  if (rows.length > 0) {
    return "rows";
  }
  return query.page > 1 ? "gone" : "none";
}

export { answerOf };
export type { Answer };
