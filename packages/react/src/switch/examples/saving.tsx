"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch in the loading state (`busy`) while its change is saved: it shows what the user chose, keeps focus, and ignores a second click. */
function SwitchSaving(): ReactNode {
  const [backedUp, setBackedUp] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        busy={saving}
        checked={backedUp}
        label="Back up every night"
        onCheckedChange={(checked: boolean) => {
          setBackedUp(checked);
          setSaving(true);
        }}
      />
      <Button
        className="justify-self-start"
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Finish saving
      </Button>
    </div>
  );
}

export { SwitchSaving };
