"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** What not to do: text the user must read before they click, in a tooltip. A tooltip never opens on touch screens. */
function TooltipMustRead(): ReactNode {
  return (
    <Tooltip content="This cannot be undone">
      <Button variant="destructive">Delete the voice</Button>
    </Tooltip>
  );
}

export { TooltipMustRead };
