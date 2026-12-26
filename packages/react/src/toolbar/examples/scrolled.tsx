"use client";

import { Toolbar, ToolbarSeparator } from "@lynstack/gom-react/toolbar";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** The heading levels, by label. */
const LEVELS = ["H1", "H2", "H3", "H4", "H5", "H6"] as const;

/** A heading icon, supplied by the app, 16 px. */
function headingIcon(): ReactNode {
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
      <path d="M4 3v10M12 3v10M4 8h8" />
    </svg>
  );
}

/** A toolbar of one line, as above a phone's keyboard: the tools that do not fit are reached by scrolling horizontally, and with the arrow keys. */
function ToolbarScrolled(): ReactNode {
  const [level, setLevel] = useState("H2");
  return (
    <div className="w-full max-w-64 rounded-xl border border-border bg-card">
      <Toolbar label="Heading" overflow="scroll">
        <ToggleButton
          icon={headingIcon()}
          label="Heading"
          labelHidden
          onPressedChange={(pressed: boolean) => {
            setLevel(pressed ? "H1" : "");
          }}
          pressed={level !== ""}
          size="sm"
        />
        <ToolbarSeparator />
        {LEVELS.map((one: string) => (
          <ToggleButton
            key={one}
            label={one}
            onPressedChange={(pressed: boolean) => {
              setLevel(pressed ? one : "");
            }}
            pressed={level === one}
            size="sm"
          />
        ))}
      </Toolbar>
    </div>
  );
}

export { ToolbarScrolled };
