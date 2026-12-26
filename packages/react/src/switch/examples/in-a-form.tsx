"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch above a Save button, which a form should avoid: a switch tells the user that it takes effect immediately, and this one waits for the button. */
function SwitchInAForm(): ReactNode {
  const [shared, setShared] = useState(false);
  return (
    <div className="grid w-full max-w-80 justify-items-start gap-4">
      <Switch
        checked={shared}
        className="w-full"
        label="Share this voice"
        onCheckedChange={setShared}
      />
      <Button variant="primary">Save changes</Button>
    </div>
  );
}

export { SwitchInAForm };
