"use client";

import type { DataTableColumn, TableInput } from "./data-table-props.ts";
import { useEffect, useRef } from "react";
import type { Answer } from "./answer.ts";
import type { DataTableQuery } from "@lynstack/gom-core/data-table";
import { announce } from "@lynstack/gom-core/announce";
import { sameQuery } from "./same-query.ts";

/** What a screen reader was last told, and the query it was told of. */
interface Heard {
  readonly query: DataTableQuery;
  readonly words: string;
}

/** The column that sorts the rows, and its order, in the words of the app. */
function sortSaid<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
): string {
  const { sort } = props.query;
  const column = props.columns.find(
    (one: DataTableColumn<Row>) => one.id === sort?.column,
  );
  return sort === undefined || column?.sort === undefined
    ? ""
    : `${column.header}: ${column.sort[sort.direction]}. `;
}

/** What `answer` is in words: `rowsSaid` is how many rows there are, or that the page is past the last. */
function wordsOf<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  answer: Answer,
  rowsSaid: string,
): string {
  if (answer === "failed") {
    return props.words.failed;
  }
  if (answer === "none") {
    return props.words.noRows;
  }
  return answer === "rows" ? `${sortSaid(props)}${rowsSaid}` : rowsSaid;
}

/**
 * Says each answer once it is here, and not when the user asked for it:
 * the order and the rows it gives, or why there are none. The first one is
 * read where it stands, as the page is.
 */
function useSaid<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  answer: Answer,
  rowsSaid: string,
): void {
  const { query } = props;
  const heard = useRef<Heard>(undefined);
  // An error over the rows is the banner's to say.
  const wrong = Boolean(props.error) && answer !== "failed";
  const settled = props.busy !== true && answer !== "loading" && !wrong;
  const words = wordsOf(props, answer, rowsSaid);
  useEffect(() => {
    const last = heard.current;
    if (settled) {
      heard.current = { query, words };
    }
    const another =
      last !== undefined &&
      !(last.words === words && sameQuery(last.query, query));
    if (settled && another) {
      announce(words);
    }
  }, [query, settled, words]);
}

export { useSaid };
