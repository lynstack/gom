"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** A device that can take a file. */
type Device = "laptop" | "phone" | "tablet";

/** Options as cards: each is a box that is clickable as a whole. The last one is disabled. */
function RadioGroupCards(): ReactNode {
  const [device, setDevice] = useState<Device>("phone");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        label="Send to"
        onValueChange={setDevice}
        options={[
          {
            description: "Has this page open",
            label: "Lan's phone",
            value: "phone",
          },
          {
            description: "Last opened yesterday",
            label: "Laptop at home",
            value: "laptop",
          },
          {
            description: "Has never taken a file",
            disabled: true,
            label: "Tablet",
            value: "tablet",
          },
        ]}
        value={device}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupCards };
