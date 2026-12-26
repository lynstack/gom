"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * An action that succeeded, with a warning.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastWarned(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({
          description: "Two lines were longer than 500 characters.",
          title: "Saved, with 2 lines cut",
          variant: "warning",
        });
      }}
    >
      Save
    </Button>
  );
}

export { ToastWarned };
