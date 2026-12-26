"use client";

import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A link in a line of text, with a tooltip that says where it leads. */
function TooltipOnALink(): ReactNode {
  return (
    <p className="text-sm">
      See{" "}
      <Tooltip content="Opens the page of prices">
        <a
          className="rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="#props"
        >
          the plans
        </a>
      </Tooltip>{" "}
      before you upgrade.
    </p>
  );
}

export { TooltipOnALink };
