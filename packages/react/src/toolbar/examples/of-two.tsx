"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { Toolbar } from "@lynstack/gom-react/toolbar";

/** A line icon supplied by the app, 16 px. The `label` of its tool is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const COPY =
  "M5.5 5.5v-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M3.5 5.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z";
const TRASH =
  "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.75 7v3.5M9.25 7v3.5";

function act(): void {
  // The app copies or deletes the recording here.
}

/** Two buttons as a toolbar, which a view should avoid: Tab reaches two buttons as fast, and a screen reader announces a group that groups nothing. */
function ToolbarOfTwo(): ReactNode {
  return (
    <Toolbar label="Recording">
      <IconButton label="Copy the link" onClick={act} size="sm">
        {icon(COPY)}
      </IconButton>
      <IconButton label="Delete forever" onClick={act} size="sm">
        {icon(TRASH)}
      </IconButton>
    </Toolbar>
  );
}

export { ToolbarOfTwo };
