"use client";

import { dismissToast, toast } from "@lynstack/gom-react/toast";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/**
 * A toast that is replaced, not stacked, and one that your app dismisses.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastOneForOne(): ReactNode {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() => {
          toast({ id: "copied", title: "Link copied" });
        }}
      >
        Copy the link
      </Button>
      <Button
        onClick={() => {
          dismissToast("copied");
        }}
        variant="ghost"
      >
        Close it
      </Button>
    </div>
  );
}

export { ToastOneForOne };
