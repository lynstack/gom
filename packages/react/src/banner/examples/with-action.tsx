"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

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
          }}
          size="sm"
          variant="outline"
        >
          Try again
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
