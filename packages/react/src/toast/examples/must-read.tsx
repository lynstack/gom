"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * What not to do: a field error in a toast, which goes away or is dismissed. It belongs next to the field.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastMustRead(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({
          description: "Use 40 characters or fewer.",
          title: "The name is too long",
          variant: "destructive",
        });
      }}
      variant="primary"
    >
      Save the voice
    </Button>
  );
}

export { ToastMustRead };
