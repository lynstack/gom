"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How long this save takes to fail again. Yours ends when your server answers. */
const TAKES_MS = 1500;

/** What failed, what happened to the user's work, and the one action that retries. */
function BannerWithAction(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <Banner
      actions={
        <Button
          busy={saving}
          onClick={() => {
            setSaving(true);
            setTimeout(() => {
              setSaving(false);
            }, TAKES_MS);
          }}
          size="sm"
          variant="outline"
        >
          {saving ? "Saving…" : "Try again"}
        </Button>
      }
      className="w-full max-w-xl"
      title="Not saved"
      variant="destructive"
    >
      The connection was lost. Your changes are still on this device.
    </Banner>
  );
}

export { BannerWithAction };
