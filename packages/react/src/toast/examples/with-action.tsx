"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/**
 * A voice that is deleted, and a toast with an action that restores it.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastWithAction(): ReactNode {
  const [deleted, setDeleted] = useState(false);
  return (
    <Button
      disabled={deleted}
      onClick={() => {
        setDeleted(true);
        toast({
          action: {
            label: "Undo",
            onClick: () => {
              setDeleted(false);
            },
          },
          description: "You can bring it back.",
          title: "Voice deleted",
        });
      }}
      variant="outline"
    >
      Delete the voice
    </Button>
  );
}

export { ToastWithAction };
