"use client";

import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A download icon, supplied by the app. */
function downloadIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

/** An icon button in the loading state (`busy`) while it downloads: its label says so, and a second click does nothing. */
function IconButtonSaving(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton
        busy={saving}
        label={saving ? "Downloading…" : "Download"}
        onClick={() => {
          setSaving(true);
        }}
        variant="outline"
      >
        {downloadIcon()}
      </IconButton>
      <Button
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { IconButtonSaving };
