"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** Two buttons, each with a tooltip that says what clicking it leads to. */
function TooltipDescription(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Everyone with the link can read it">
        <Button variant="primary">Publish</Button>
      </Tooltip>
      <Tooltip content="Only you can see a draft">
        <Button>Save the draft</Button>
      </Tooltip>
    </div>
  );
}

export { TooltipDescription };
