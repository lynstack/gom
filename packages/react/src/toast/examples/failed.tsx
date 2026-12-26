"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * A failure, which stays until the user closes it.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastFailed(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({
          description: "Check your connection and try again.",
          title: "Could not send the invitation",
          variant: "destructive",
        });
      }}
    >
      Send the invitation
    </Button>
  );
}

export { ToastFailed };
