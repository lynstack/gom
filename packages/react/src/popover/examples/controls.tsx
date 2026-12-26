"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A few controls that apply immediately, under a title. */
function PopoverControls(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <Popover
      title="Reading"
      trigger={<Button variant="outline">Reading</Button>}
    >
      <Switch
        checked={follows}
        label="Scroll with the voice"
        onCheckedChange={setFollows}
      />
      <Switch
        checked={highlights}
        label="Highlight the sentence"
        onCheckedChange={setHighlights}
      />
    </Popover>
  );
}

export { PopoverControls };
