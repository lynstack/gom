"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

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

const UNDO = "M3 6.5h6.5a3.5 3.5 0 0 1 0 7H6M3 6.5l3-3M3 6.5l3 3";
const REDO = "M13 6.5H6.5a3.5 3.5 0 0 0 0 7H10M13 6.5l-3-3M13 6.5l-3 3";
const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";

/** The tools of a text editor, as one Tab stop: two actions, a separator, and two formats that are on or off. Of undo and redo, the one with nothing to do is disabled, and focus moves from it to the other. */
function ToolbarFormatting(): ReactNode {
  const [undone, setUndone] = useState(false);
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar label="Formatting">
      <IconButton
        disabled={undone}
        label="Undo"
        onClick={() => {
          setUndone(true);
        }}
        size="sm"
      >
        {icon(UNDO)}
      </IconButton>
      <IconButton
        disabled={!undone}
        label="Redo"
        onClick={() => {
          setUndone(false);
        }}
        size="sm"
      >
        {icon(REDO)}
      </IconButton>
      <ToolbarSeparator />
      <ToggleButton
        icon={icon(BOLD)}
        label="Bold"
        labelHidden
        onPressedChange={setBold}
        pressed={bold}
        size="sm"
      />
      <ToggleButton
        icon={icon(ITALIC)}
        label="Italic"
        labelHidden
        onPressedChange={setItalic}
        pressed={italic}
        size="sm"
      />
    </Toolbar>
  );
}

export { ToolbarFormatting };
