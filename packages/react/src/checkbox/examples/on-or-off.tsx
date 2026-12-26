"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox that applies a setting immediately, which a settings panel should avoid: a setting that takes effect immediately is a Switch. */
function CheckboxOnOrOff(): ReactNode {
  const [notified, setNotified] = useState(true);
  return (
    <div className="grid w-full max-w-80">
      <Checkbox
        checked={notified}
        label="Notifications"
        onCheckedChange={setNotified}
      />
    </div>
  );
}

export { CheckboxOnOrOff };
