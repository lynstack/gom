"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox with a label and a description. It is controlled: state holds `checked`, and `onCheckedChange` updates it. */
function CheckboxWithDescription(): ReactNode {
  const [remembered, setRemembered] = useState(false);
  return (
    <div className="grid w-full max-w-80">
      <Checkbox
        checked={remembered}
        description="You won't need the code next time."
        label="Remember this device"
        onCheckedChange={setRemembered}
      />
    </div>
  );
}

export { CheckboxWithDescription };
