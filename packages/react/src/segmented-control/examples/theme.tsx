"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How the app looks. */
type Theme = "dark" | "light" | "system";

/** A segmented control with its label. It is controlled: state holds the selected value, and `onValueChange` updates it. */
function SegmentedControlTheme(): ReactNode {
  const [theme, setTheme] = useState<Theme>("light");
  return (
    <SegmentedControl
      label="Theme"
      onValueChange={setTheme}
      options={[
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
        { label: "System", value: "system" },
      ]}
      value={theme}
    />
  );
}

export { SegmentedControlTheme };
