"use client";

import { COLUMNS, ORDERS } from "./data-table-orders.cases.tsx";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import { FIRST, idOf } from "./data-table-held.cases.tsx";
import type { Order, OrderFilters } from "./data-table-orders.cases.tsx";
import { useEffect, useState } from "react";
import type { DataTableQuery } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./data-table-words.cases.tsx";

/** How long the server of the cases takes, in ms. */
const ANSWERS_AFTER = 400;

/** What the server said last, and to which query. */
interface Answer {
  readonly error?: string;
  readonly query?: DataTableQuery<OrderFilters>;
  readonly rowCount?: number;
  readonly rows?: readonly Order[];
}

/** What the server says to `query`: it fails once for the word `lỗi`, and then answers it. */
function answerTo(query: DataTableQuery<OrderFilters>, tries: number): Answer {
  return query.search === "lỗi" && tries === 0
    ? { error: "Máy chủ không trả lời.", query }
    : { ...queryRows(ORDERS, COLUMNS, query), query };
}

/** A table of orders on a slow server, which keeps the last rows until the next are here. */
function ServedOrders(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [asked, setAsked] = useState(0);
  const [tries, setTries] = useState(0);
  const [answer, setAnswer] = useState<Answer>({});
  useEffect(() => {
    const wait = setTimeout(() => {
      setAnswer(answerTo(query, tries));
    }, ANSWERS_AFTER);
    return (): void => {
      clearTimeout(wait);
    };
  }, [query, tries]);
  return (
    <div className="grid w-full gap-3">
      <output className="text-sm text-muted-foreground">
        {`Đã hỏi ${asked} lần`}
      </output>
      <DataTable
        busy={answer.query !== query}
        columns={COLUMNS}
        empty="Không có đơn nào khớp."
        error={answer.error}
        label="Đơn hàng trên máy chủ"
        onQueryChange={(next: DataTableQuery<OrderFilters>) => {
          setQuery(next);
          setAsked(asked + 1);
          setTries(0);
        }}
        onRetry={() => {
          setTries(tries + 1);
          setAnswer({});
        }}
        query={query}
        rowCount={answer.rowCount}
        rowId={idOf}
        rowName={(order: Order) => order.who}
        rows={answer.rows}
        words={WORDS}
      />
    </div>
  );
}

export { ServedOrders };
