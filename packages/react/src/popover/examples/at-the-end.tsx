"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** Three sliders: your own icon for settings. */
function settingsIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <path d="M4 6h3m4 0h5M4 10h8m4 0h0M4 14h2m4 0h6" />
      <circle cx="9" cy="6" r="1.75" />
      <circle cx="14" cy="10" r="1.75" />
      <circle cx="8" cy="14" r="1.75" />
    </svg>
  );
}

/** A popover at the end of a row. Its trigger shows only an icon, so it is an IconButton, whose label is the popover's accessible name, and the box aligns with the end edge of the trigger. */
function PopoverAtTheEnd(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-border bg-card py-2 ps-4 pe-2 text-sm font-medium text-card-foreground">
      Lan’s voice
      <Popover
        align="end"
        trigger={<IconButton label="Reading">{settingsIcon()}</IconButton>}
      >
        <Switch
          checked={follows}
          label="Scroll with the voice"
          onCheckedChange={setFollows}
        />
        <Switch
          checked={highlights}
          label="Highlight the sentence"
          onCheckedChange={setHighlights}
        />
      </Popover>
    </div>
  );
}

export { PopoverAtTheEnd };
