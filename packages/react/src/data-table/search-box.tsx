"use client";

import type { ReactNode } from "react";
import { SearchIcon } from "#src/icons/search.tsx";
import { Spinner } from "#src/spinner/spinner.tsx";
import type { TableModel } from "./table-model.ts";
import { changeQuery } from "@lynstack/gom-core/data-table";
import { useSearch } from "./use-search.ts";

/** What is read of the input that the user types in. */
interface Typed {
  readonly value: string;
}

/** The field that searches the rows, with a spinner while the answer is on its way. */
function SearchBox<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { classNames, props: table } = props.model;
  const { onQueryChange, query, words } = table;
  const search = useSearch(query.search, (text: string) => {
    onQueryChange(changeQuery(query, { search: text }));
  });
  const waiting = table.busy === true && search.draft !== "";

  return (
    <div className={classNames.search} data-part="search">
      <SearchIcon className={classNames.searchIcon} data-part="search-icon" />
      <input
        aria-label={words.search}
        className={classNames.searchInput}
        data-part="search-input"
        onChange={(event: { readonly currentTarget: Typed }) => {
          search.type(event.currentTarget.value);
        }}
        onKeyDown={(event: { readonly key: string }) => {
          if (event.key === "Enter") {
            search.send();
          }
        }}
        placeholder={words.searchPlaceholder}
        type="search"
        value={search.draft}
      />
      {waiting ? (
        <span className={classNames.searchBusy} data-part="search-busy">
          <Spinner size="sm" />
        </span>
      ) : undefined}
    </div>
  );
}

export { SearchBox };
