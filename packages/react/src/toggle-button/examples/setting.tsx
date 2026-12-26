"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A persistent setting as a toggle button, which a view should avoid: off, it looks like plain text, and nothing shows that it can be turned on. */
function ToggleButtonSetting(): ReactNode {
  const [shared, setShared] = useState(false);
  return (
    <ToggleButton
      label="Share this voice"
      onPressedChange={setShared}
      pressed={shared}
    />
  );
}

export { ToggleButtonSetting };
