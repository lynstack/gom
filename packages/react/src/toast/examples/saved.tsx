"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * A button that confirms in a toast that its action succeeded.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastSaved(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({ title: "Changes saved", variant: "success" });
      }}
      variant="primary"
    >
      Save
    </Button>
  );
}

export { ToastSaved };
