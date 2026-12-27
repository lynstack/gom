"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";

function turned(): void {
  // A popover that stands still takes no press.
}

/** Two switches of how a voice reads, the first one on, for a popover that stands still. */
function ReadingSwitches(): ReactNode {
  return (
    <>
      <Switch checked label="Scroll with the voice" onCheckedChange={turned} />
      <Switch
        checked={false}
        label="Highlight the sentence"
        onCheckedChange={turned}
      />
    </>
  );
}

export { ReadingSwitches };
