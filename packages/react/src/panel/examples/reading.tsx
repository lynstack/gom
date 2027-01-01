"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A few settings that apply immediately: next to their button on a wide screen, and in a sheet on a phone. */
function PanelReading(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <Panel
      closeLabel="Close"
      description="They apply from the next sentence."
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
    </Panel>
  );
}

export { PanelReading };
