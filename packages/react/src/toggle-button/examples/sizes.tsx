"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** An italic icon, supplied by the app, at the size its button needs. */
function italicIcon(size: "size-3.5" | "size-4" | "size-5"): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M7 3h5M4 13h5M9.5 3l-3 10" />
    </svg>
  );
}

/** The three sizes, with only an icon and with a visible label: 28, 32 and 40 px tall. */
function ToggleButtonSizes(): ReactNode {
  const [slanted, setSlanted] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToggleButton
        icon={italicIcon("size-3.5")}
        label="Italic"
        labelHidden
        onPressedChange={setSlanted}
        pressed={slanted}
        size="xs"
      />
      <ToggleButton
        icon={italicIcon("size-4")}
        label="Italic"
        labelHidden
        onPressedChange={setSlanted}
        pressed={slanted}
        size="sm"
      />
      <ToggleButton
        icon={italicIcon("size-5")}
        label="Italic"
        labelHidden
        onPressedChange={setSlanted}
        pressed={slanted}
      />
      <ToggleButton
        label="Italic"
        onPressedChange={setSlanted}
        pressed={slanted}
        size="xs"
      />
      <ToggleButton
        label="Italic"
        onPressedChange={setSlanted}
        pressed={slanted}
        size="sm"
      />
      <ToggleButton
        label="Italic"
        onPressedChange={setSlanted}
        pressed={slanted}
      />
    </div>
  );
}

export { ToggleButtonSizes };
