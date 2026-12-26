"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { useState } from "react";

/** A disk, your own icon: 16 px, the size of the spinner that replaces it. */
function saveIcon(): ReactNode {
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
      <path d="M3 2.75h8l2.25 2.25v8.25H3z" />
      <path d="M5.5 2.75v3.5h4.5v-3.5M5.5 13.25v-4h5v4" />
    </svg>
  );
}

/** While the save is in progress, the spinner replaces the icon and the label says so. */
function SpinnerInAButton(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        busy={saving}
        onClick={() => {
          setSaving(true);
        }}
        variant="primary"
      >
        {saving ? <Spinner /> : saveIcon()}
        {saving ? "Saving…" : "Save changes"}
      </Button>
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

export { SpinnerInAButton };
