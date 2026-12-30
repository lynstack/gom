"use client";

import type { ReactElement, ReactNode } from "react";
import { Popover } from "@lynstack/gom-react/popover";
import { SplitButton } from "@lynstack/gom-react/split-button";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

function copyLink(): void {
  // Your app copies the link here.
}

/** Settings of the action rather than other actions: they open in a popover, which stays open while the user changes them. */
function SplitButtonWithPopover(): ReactNode {
  const [editable, setEditable] = useState(false);

  function settings(trigger: Readonly<ReactElement>): ReactNode {
    return (
      <Popover align="end" title="Link settings" trigger={trigger}>
        <Switch
          checked={editable}
          label="Anyone with the link can edit"
          onCheckedChange={setEditable}
        />
      </Popover>
    );
  }

  return (
    <SplitButton
      more={settings}
      moreLabel="Link settings"
      onClick={copyLink}
      variant="outline"
    >
      Copy link
    </SplitButton>
  );
}

export { SplitButtonWithPopover };
