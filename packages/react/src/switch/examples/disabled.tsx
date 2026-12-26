"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch for a setting that is not available yet is disabled: here, until the switch above it is on. */
function SwitchDisabled(): ReactNode {
  const [located, setLocated] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch checked={located} label="Location" onCheckedChange={setLocated} />
      <Switch
        checked={located && shown}
        description="Friends see where you are."
        disabled={!located}
        label="Show me on the map"
        onCheckedChange={setShown}
      />
    </div>
  );
}

export { SwitchDisabled };
