"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** A note with a link, which a tooltip cannot contain. The trigger's text is the popover's accessible name. */
function PopoverNote(): ReactNode {
  return (
    <Popover trigger={<Button variant="ghost">How characters count</Button>}>
      <p>
        Each character that is read counts once, spaces too. Reading a passage
        again counts nothing more.
      </p>
      <p>
        <a
          className="rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="#props"
        >
          See the plans
        </a>
      </p>
    </Popover>
  );
}

export { PopoverNote };
