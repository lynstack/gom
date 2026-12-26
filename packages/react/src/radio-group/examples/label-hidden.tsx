"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** A device that can take a file. */
type Device = "laptop" | "phone";

/** A group with a hidden label: the heading above it says "Send to", so `label` repeats that text for screen readers. */
function RadioGroupLabelHidden(): ReactNode {
  const [device, setDevice] = useState<Device>("phone");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">Send to</h3>
      <RadioGroup
        label="Send to"
        labelHidden
        onValueChange={setDevice}
        options={[
          { label: "Lan's phone", value: "phone" },
          { label: "Laptop at home", value: "laptop" },
        ]}
        value={device}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupLabelHidden };
