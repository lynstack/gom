"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** Text too long for one line wraps, at 240 px. */
function TooltipLong(): ReactNode {
  return (
    <Tooltip content="This voice reads long passages more slowly, so that they are easier to follow">
      <Button variant="outline">Tâm’s voice</Button>
    </Tooltip>
  );
}

export { TooltipLong };
