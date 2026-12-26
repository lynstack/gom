"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** How fast a voice reads. */
type Speed = "fast" | "normal" | "slow";

/** A select that hides three short options, which a form should avoid: the user opens a list to see what a row of segments would show. */
function SelectFewOptions(): ReactNode {
  const [speed, setSpeed] = useState<Speed>("normal");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        label="Reading speed"
        onValueChange={setSpeed}
        options={[
          { label: "Slow", value: "slow" },
          { label: "Normal", value: "normal" },
          { label: "Fast", value: "fast" },
        ]}
        value={speed}
      />
    </div>
  );
}

export { SelectFewOptions };
