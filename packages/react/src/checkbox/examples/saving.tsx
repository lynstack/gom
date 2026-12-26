"use client";

import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox in the loading state (`busy`) while its change is saved: it shows the new value, keeps focus and ignores a second click. */
function CheckboxSaving(): ReactNode {
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Checkbox
        busy={saving}
        checked={done}
        label="Chapter 1 is proofread"
        onCheckedChange={(checked: boolean) => {
          setDone(checked);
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

export { CheckboxSaving };
