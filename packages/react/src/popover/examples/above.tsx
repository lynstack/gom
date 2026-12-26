"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A popover that opens above its trigger, as from a bar at the bottom of the viewport. */
function PopoverAbove(): ReactNode {
  const [follows, setFollows] = useState(true);
  return (
    <div className="flex w-full pt-28">
      <Popover
        side="top"
        title="Reading"
        trigger={<Button variant="outline">Reading</Button>}
      >
        <Switch
          checked={follows}
          label="Scroll with the voice"
          onCheckedChange={setFollows}
        />
      </Popover>
    </div>
  );
}

export { PopoverAbove };
