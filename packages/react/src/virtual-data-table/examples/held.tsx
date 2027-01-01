"use client";

import { COLUMNS, FIRST, eventsOf } from "./events.ts";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "./words.ts";
import { queryRows } from "@lynstack/gom-react/data-table";
import { useState } from "react";

/** How many events the app holds. */
const COUNT = 5000;
const LOG = eventsOf(COUNT);

/** Every row is here already, so one page holds them all, and there are never more. */
function VirtualDataTableHeld(): ReactNode {
  const [query, setQuery] = useState({ ...FIRST, pageSize: LOG.length });
  const { rowCount, rows } = queryRows(LOG, COLUMNS, query);
  return (
    <VirtualDataTable
      className="h-105"
      columns={COLUMNS}
      empty="No event matches."
      label="Log, all of it"
      more="end"
      onMore={() => {
        // There are no more.
      }}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => `${event.action}, ${event.time}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { VirtualDataTableHeld };
