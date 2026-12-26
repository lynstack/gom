"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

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

const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";
const CODE = "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5";

/** Three formats of the selected text, each on or off. They are controlled: the app keeps which are on in state, and updates it on each click. */
function ToggleButtonFormats(): ReactNode {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [code, setCode] = useState(false);
  return (
    <div className="flex items-center gap-1">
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
      <ToggleButton
        icon={icon(CODE)}
        label="Code"
        labelHidden
        onPressedChange={setCode}
        pressed={code}
        size="sm"
      />
    </div>
  );
}

export { ToggleButtonFormats };
