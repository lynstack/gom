"use client";

import type { ReactNode } from "react";
import { SearchField } from "#src/search-field/search-field.tsx";
import type { TableModel } from "./table-model.ts";
import { changeQuery } from "@lynstack/gom-core/data-table";
import { useSearch } from "./use-search.ts";

/** The field that searches the rows, with a spinner while the answer is on its way. */
function SearchBox<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { classNames, props: table } = props.model;
  const { onQueryChange, query, words } = table;
  const search = useSearch(query.search, (text: string) => {
    onQueryChange(changeQuery(query, { search: text }));
  });

  return (
    <div className={classNames.search} data-part="search">
      <SearchField
        busy={table.busy === true && search.draft !== ""}
        label={words.search}
        onSearch={() => {
          search.send();
        }}
        onValueChange={(text: string) => {
          search.type(text);
        }}
        placeholder={words.searchPlaceholder}
        size="compact"
        value={search.draft}
      />
    </div>
  );
}

export { SearchBox };
