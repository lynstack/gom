"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A button in the loading state (`busy`) while it saves: it keeps focus and ignores a second click. */
function ButtonSaving(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        busy={saving}
        onClick={() => {
          setSaving(true);
        }}
        variant="primary"
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      <Button
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { ButtonSaving };
