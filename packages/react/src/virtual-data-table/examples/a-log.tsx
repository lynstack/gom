"use client";

import { COLUMNS, FIRST, eventsOf } from "./events.ts";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "./words.ts";
import { queryRows } from "@lynstack/gom-react/data-table";

/** The log of a server, which takes 600 ms to answer. */
const COUNT = 400;
const LOG = eventsOf(COUNT);
const TAKES_MS = 600;

/** The next 40 events are asked for before the user reaches the last one. */
function VirtualDataTableALog(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [asked, setAsked] = useState(1);
  const [loaded, setLoaded] = useState(0);
  const pageSize = loaded * FIRST.pageSize;
  const { rowCount, rows } = queryRows(LOG, COLUMNS, { ...query, pageSize });

  useEffect(() => {
    const wait = setTimeout(() => {
      setLoaded(asked);
    }, TAKES_MS);
    return (): void => {
      clearTimeout(wait);
    };
  }, [asked]);

  const rest = rows.length < rowCount ? "ready" : "end";
  return (
    <VirtualDataTable
      className="h-105"
      columns={COLUMNS}
      empty="No event matches."
      label="Log"
      more={asked === loaded ? rest : "loading"}
      onMore={() => {
        setAsked(loaded + 1);
      }}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => `${event.action}, ${event.time}`}
      rows={loaded === 0 ? undefined : rows}
      words={WORDS}
    />
  );
}

export { VirtualDataTableALog };
