"use client";

import { FlagIcon } from "@lynstack/gom-react/icons/flag";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";

function press(): void {
  // A button that is busy ignores a press.
}

/** A toggle button in the loading state: it is on, and the app is saving that. */
function ToggleButtonSaving(): ReactNode {
  return (
    <div className="flex items-center gap-3">
      <ToggleButton
        busy
        icon={<FlagIcon />}
        label="Flagged"
        onPressedChange={press}
        pressed
      />
      <span className="text-sm text-muted-foreground">Saving…</span>
    </div>
  );
}

export { ToggleButtonSaving };
