"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/**
 * A dismissible banner with every part a banner has: a title, a
 * message, one action and the close button. Your app removes it in
 * `onClose`, and here offers to show it again.
 */
function BannerClosed(): ReactNode {
  const [shown, setShown] = useState(true);
  if (!shown) {
    return (
      <Button
        onClick={() => {
          setShown(true);
        }}
        variant="outline"
      >
        Show it again
      </Button>
    );
  }
  return (
    <Banner
      actions={
        <Button size="sm" variant="outline">
          Renew
        </Button>
      }
      className="w-full max-w-xl"
      closeLabel="Close"
      onClose={() => {
        setShown(false);
      }}
      title="The link expires soon"
      variant="warning"
    >
      This shared link stops working in 2 days.
    </Banner>
  );
}

export { BannerClosed };
