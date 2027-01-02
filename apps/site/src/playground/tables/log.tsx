"use client";

import {
  COLUMNS,
  FIRST,
  eventsOf,
} from "@cases/virtual-data-table/examples/events.ts";
import type {
  DataTableNarrow,
  DataTableSize,
} from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "@cases/virtual-data-table/examples/words.ts";
import { queryRows } from "@lynstack/gom-react/data-table";
import { useState } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a virtual data table that its playground sets. The table itself sets its query. */
type LogShown = Readonly<{
  busy: boolean;
  error: string;
  label: string;
  more: "end" | "failed" | "loading" | "ready";
  narrow: DataTableNarrow;
  size: DataTableSize;
}>;

const COUNT = 200;
const LOG = eventsOf(COUNT);

function askForMore(): void {
  // An app asks its server for the next rows here.
}

/** A log that the page holds whole. */
function Log(props: { readonly shown: LogShown }): ReactNode {
  const { busy, error, label, more, narrow, size } = props.shown;
  const [query, setQuery] = useState(FIRST);
  const all = { ...query, pageSize: COUNT };
  const { rowCount, rows } = queryRows(LOG, COLUMNS, all);
  return (
    <VirtualDataTable
      busy={busy}
      className="h-80"
      columns={COLUMNS}
      empty="No event matches."
      error={wordsOf(error)}
      label={label}
      more={more}
      narrow={narrow}
      onMore={askForMore}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => `${event.action}, ${event.time}`}
      rows={rows}
      size={size}
      words={WORDS}
    />
  );
}

export { Log };
export type { LogShown };
