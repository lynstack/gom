"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A line icon supplied by the app, 16 px. The button's `label` is its accessible name. */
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
const SHARE =
  "M8 10V2.5m0 0L5.5 5M8 2.5 10.5 5M3 9v3.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9";
const TRASH =
  "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.75 7v3.5M9.25 7v3.5";

function copy(): void {
  // The app copies the recording's link here.
}

function share(): void {
  // The app opens what shares the recording here.
}

function remove(): void {
  // The app deletes the recording here, once the user has confirmed.
}

/** Three actions on a recording, in a row, 4 px apart: each shows its label in a tooltip on hover and on keyboard focus. */
function IconButtonToolbar(): ReactNode {
  return (
    <div className="flex items-center gap-1">
      <IconButton label="Copy the link" onClick={copy} size="sm">
        {icon(COPY)}
      </IconButton>
      <IconButton label="Share" onClick={share} size="sm">
        {icon(SHARE)}
      </IconButton>
      <IconButton label="Delete forever" onClick={remove} size="sm">
        {icon(TRASH)}
      </IconButton>
    </div>
  );
}

export { IconButtonToolbar };
