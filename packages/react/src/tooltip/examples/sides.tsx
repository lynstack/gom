"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A tooltip on each side of its trigger: above by default, below, and at the start or the end of the text direction. */
function TooltipSides(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Above, when no side is given">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip content="Under the button" side="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip content="Where a line starts" side="start">
        <Button>Start</Button>
      </Tooltip>
      <Tooltip content="Where a line ends" side="end">
        <Button>End</Button>
      </Tooltip>
    </div>
  );
}

export { TooltipSides };
