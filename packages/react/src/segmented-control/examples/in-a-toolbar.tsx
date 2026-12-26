"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** What an editor shows of a text. */
type View = "preview" | "source";

/** A line icon your app supplies, 16 px. The button's `label` is its accessible name. */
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

const BOLD = "M4.5 3h4a2.5 2.5 0 0 1 0 5h-4zM4.5 8h4.75a2.5 2.5 0 0 1 0 5H4.5z";
const LIST = "M6 4h7.5M6 8h7.5M6 12h7.5M2.75 4h.5M2.75 8h.5M2.75 12h.5";

function embolden(): void {
  // The app makes the selected text bold here.
}

function list(): void {
  // The app turns the chosen lines into a list here.
}

/** A small segmented control at the end of a toolbar, with a hidden label: its segments say what is being chosen. */
function SegmentedControlInAToolbar(): ReactNode {
  const [view, setView] = useState<View>("preview");
  return (
    <div className="flex w-full max-w-md items-center gap-1">
      <IconButton label="Bold" onClick={embolden} size="sm">
        {icon(BOLD)}
      </IconButton>
      <IconButton label="List" onClick={list} size="sm">
        {icon(LIST)}
      </IconButton>
      <SegmentedControl
        className="ms-auto"
        label="View"
        labelHidden
        onValueChange={setView}
        options={[
          { label: "Preview", value: "preview" },
          { label: "Source", value: "source" },
        ]}
        size="sm"
        value={view}
      />
    </div>
  );
}

export { SegmentedControlInAToolbar };
