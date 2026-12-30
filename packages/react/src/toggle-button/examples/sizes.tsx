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

/** Each size, with the size of its icon where the icon stands alone. */
const SIZES = [
  ["xs", "size-3.5"],
  ["sm", "size-4"],
  ["compact", "size-4"],
  ["md", "size-5"],
] as const;

/** The four sizes, with only an icon and with a visible label: 28, 32, 36 and 40 px tall. */
function ToggleButtonSizes(): ReactNode {
  const [slanted, setSlanted] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SIZES.map(([size, icon]: (typeof SIZES)[number]) => (
        <ToggleButton
          icon={italicIcon(icon)}
          key={size}
          label="Italic"
          labelHidden
          onPressedChange={setSlanted}
          pressed={slanted}
          size={size}
        />
      ))}
      {SIZES.map(([size]: (typeof SIZES)[number]) => (
        <ToggleButton
          key={size}
          label="Italic"
          onPressedChange={setSlanted}
          pressed={slanted}
          size={size}
        />
      ))}
    </div>
  );
}

export { ToggleButtonSizes };
