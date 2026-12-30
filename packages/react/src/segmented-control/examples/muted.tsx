"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How a list is laid out. */
type Layout = "grid" | "list";

/** A segmented control on a gray track, with the selected segment in the color of a card. */
function SegmentedControlMuted(): ReactNode {
  const [layout, setLayout] = useState<Layout>("list");
  return (
    <SegmentedControl
      label="Layout"
      onValueChange={setLayout}
      options={[
        { label: "List", value: "list" },
        { label: "Grid", value: "grid" },
      ]}
      value={layout}
      variant="muted"
    />
  );
}

export { SegmentedControlMuted };
