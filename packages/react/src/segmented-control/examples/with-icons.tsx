"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How the app looks. */
type Theme = "dark" | "light" | "system";

/** A line icon your app supplies, 16 px. The label of its segment names it. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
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

const SUN =
  "M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1M8 5.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z";
const MOON = "M13.5 9.2A5.75 5.75 0 0 1 6.8 2.5a5.75 5.75 0 1 0 6.7 6.7Z";
const SCREEN = "M2.5 3h11v7.5h-11zM5.5 13.5h5M8 10.5v3";

/** Each segment with an icon before its label. The icon is hidden from screen readers: the label names the segment. */
function SegmentedControlWithIcons(): ReactNode {
  const [theme, setTheme] = useState<Theme>("dark");
  return (
    <SegmentedControl
      label="Theme"
      onValueChange={setTheme}
      options={[
        { icon: icon(SUN), label: "Light", value: "light" },
        { icon: icon(MOON), label: "Dark", value: "dark" },
        { icon: icon(SCREEN), label: "System", value: "system" },
      ]}
      value={theme}
    />
  );
}

export { SegmentedControlWithIcons };
