"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How a note is kept from other readers. */
type Lock = "link" | "off" | "passphrase";

/** A segmented control that fills its column: the segments share the row in proportion to the length of their labels. */
function SegmentedControlFullWidth(): ReactNode {
  const [lock, setLock] = useState<Lock>("passphrase");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <SegmentedControl
        className="w-full"
        label="Encryption"
        onValueChange={setLock}
        options={[
          { label: "Off", value: "off" },
          { label: "Passphrase", value: "passphrase" },
          { label: "Secret link", value: "link" },
        ]}
        value={lock}
      />
    </div>
  );
}

export { SegmentedControlFullWidth };
