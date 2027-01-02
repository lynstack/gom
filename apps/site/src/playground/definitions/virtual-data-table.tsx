"use client";

import { Log } from "@/playground/tables/log.tsx";
import type { LogShown } from "@/playground/tables/log.tsx";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

const OPENS: LogShown = {
  busy: false,
  error: "",
  label: "Log",
  more: "end",
  narrow: "list",
  size: "md",
};

function preview(props: PreviewProps<LogShown>): ReactNode {
  return <Log shown={props.shown} />;
}

/** The playground of VirtualDataTable: `more` shows at the end of its rows. */
function VirtualDataTablePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        "onMore={askForMore}",
        "words={WORDS}",
        "columns={COLUMNS}",
        "rowId={(event) => event.id}",
        "rowName={(event) => event.action}",
        "query={query}",
        "onQueryChange={setQuery}",
        "rows={rows}",
        "rowCount={rowCount}",
        'empty="No event matches."',
      ]}
      opens={OPENS}
      preview={preview}
      tag="VirtualDataTable"
    />
  );
}

export { VirtualDataTablePlayground };
