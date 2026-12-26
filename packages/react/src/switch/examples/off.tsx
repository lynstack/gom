"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** The minimum a switch needs: its label, whether it is on, and the callback for when the user toggles it. */
function SwitchOff(): ReactNode {
  const [notified, setNotified] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={notified}
        label="Notifications"
        onCheckedChange={setNotified}
      />
    </div>
  );
}

export { SwitchOff };
