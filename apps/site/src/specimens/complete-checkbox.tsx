"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";

/** What a control on the stage does with a change, which none of them gets: nothing. */
function ignore(): void {
  // The stage is inert.
}

/** A checkbox with every part that it can show: checked, and with an error. */
function CompleteCheckbox(): ReactNode {
  return (
    <Checkbox
      checked
      className="max-w-80"
      description="You won't need the code next time."
      error="This device could not be remembered."
      label="Remember this device"
      onCheckedChange={ignore}
    />
  );
}

export { CompleteCheckbox };
