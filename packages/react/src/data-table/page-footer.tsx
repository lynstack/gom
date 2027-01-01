"use client";

import { CursorPages } from "./cursor-pages.tsx";
import type { DataTableBaseProps } from "./data-table-props.ts";
import type { DataTableQuery } from "@lynstack/gom-core/data-table";
import { PageSizeMenu } from "./page-size-menu.tsx";
import { Pagination } from "#src/pagination/pagination.tsx";
import type { ReactNode } from "react";
import type { TableModel } from "./table-model.ts";
import { TableRange } from "./table-range.tsx";

/** What a PageFooter takes: the table, and what it says of its pages. */
interface PageFooterProps<Row, Filters extends object> {
  readonly model: TableModel<Row, Filters>;
  readonly table: DataTableBaseProps<Row, Filters>;
}

/** How many pages there are, the last one included. */
function pageCountOf<Row, Filters extends object>(
  table: DataTableBaseProps<Row, Filters>,
): number {
  return Math.ceil((table.rowCount ?? 0) / table.query.pageSize);
}

/** The two arrows of a server that pages by cursor. A press waits for the cursors of the page that is on its way. */
function cursorPagesOf<Row, Filters extends object>(
  props: PageFooterProps<Row, Filters>,
): ReactNode {
  const { model, table } = props;
  const { busy, pages, query, words } = table;
  const turn = (page: number, cursor: string | undefined) => (): void => {
    if (busy !== true) {
      model.turnTo({ ...query, cursor, page });
    }
  };
  // The first page has no cursor: the page after it leads back to none.
  const back = query.page > 1 + 1 ? pages?.previous : undefined;
  return (
    <CursorPages
      className={model.classNames.cursorPages}
      label={words.pages(table.label)}
      next={{
        label: words.next,
        onPress:
          pages?.next === undefined
            ? undefined
            : turn(query.page + 1, pages.next),
      }}
      page={words.page(query.page)}
      previous={{
        label: words.previous,
        onPress: query.page > 1 ? turn(query.page - 1, back) : undefined,
      }}
    />
  );
}

/** The pages by their numbers, of a server that counts its rows. */
function numberedPagesOf<Row, Filters extends object>(
  props: PageFooterProps<Row, Filters>,
): ReactNode {
  const { model, table } = props;
  const { query, words } = table;
  return (
    <Pagination
      className={model.classNames.pages}
      label={words.pages(table.label)}
      nextLabel={words.next}
      onPageChange={(page: number) => {
        model.turnTo({ ...query, page });
      }}
      page={query.page}
      pageCount={pageCountOf(table)}
      pageLabel={words.page}
      previousLabel={words.previous}
      size="sm"
    />
  );
}

/** What stands under the rows of a page: which they are, how many a page has, and the other pages. */
function PageFooter<Row, Filters extends object>(
  props: PageFooterProps<Row, Filters>,
): ReactNode {
  const { model, table } = props;
  const { pageSizes, pages } = table;
  return (
    <>
      <TableRange model={model} />
      {pageSizes === undefined ? undefined : (
        <div className={model.classNames.pageSize} data-part="page-size">
          <PageSizeMenu
            byCursor={pages !== undefined}
            onQueryChange={(query: DataTableQuery<Filters>) => {
              model.turnTo(query);
            }}
            query={table.query}
            sizes={pageSizes}
            words={table.words}
          />
        </div>
      )}
      {pages === undefined ? numberedPagesOf(props) : cursorPagesOf(props)}
    </>
  );
}

export { PageFooter, pageCountOf };
