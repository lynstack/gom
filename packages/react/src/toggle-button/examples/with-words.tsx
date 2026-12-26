"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px, before the label of its button. */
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

const GRID = "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z";

/** Where there is room, a toggle button shows its label, alone or after an icon: text is read faster than an icon is guessed. */
function ToggleButtonWithWords(): ReactNode {
  const [numbered, setNumbered] = useState(false);
  const [gridded, setGridded] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-1">
      <ToggleButton
        label="Line numbers"
        onPressedChange={setNumbered}
        pressed={numbered}
        size="sm"
      />
      <ToggleButton
        icon={icon(GRID)}
        label="Grid"
        onPressedChange={setGridded}
        pressed={gridded}
        size="sm"
      />
    </div>
  );
}

export { ToggleButtonWithWords };
