import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";

/** What not to do: a list of actions, which the arrow keys do not go through, and which stays open after one. */
function PanelActions(): ReactNode {
  return (
    <Panel
      closeLabel="Close"
      size="sm"
      title="The voice"
      trigger={<Button>More</Button>}
    >
      <Button variant="ghost">Rename</Button>
      <Button variant="ghost">Duplicate</Button>
      <Button variant="ghost">Delete</Button>
    </Panel>
  );
}

export { PanelActions };
