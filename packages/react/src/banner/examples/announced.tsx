"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A banner that appears when a save fails, and is announced to screen readers at once. */
function BannerAnnounced(): ReactNode {
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid w-full max-w-xl gap-3">
      {failed && (
        <Banner announce="assertive" title="Not saved" variant="destructive">
          The connection was lost. Your changes are still on this device.
        </Banner>
      )}
      <Button
        className="justify-self-start"
        onClick={() => {
          setFailed(true);
        }}
        variant="primary"
      >
        Save
      </Button>
    </div>
  );
}

export { BannerAnnounced };
