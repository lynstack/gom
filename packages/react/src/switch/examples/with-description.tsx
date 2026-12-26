"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch with a label and a description: the app keeps `checked` in state and updates it when the user toggles the switch. */
function SwitchWithDescription(): ReactNode {
  const [remembered, setRemembered] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={remembered}
        description="You won't need the code next time."
        label="Remember this device"
        onCheckedChange={setRemembered}
      />
    </div>
  );
}

export { SwitchWithDescription };
