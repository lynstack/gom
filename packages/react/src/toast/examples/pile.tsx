"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/**
 * A button that shows one more toast at each click: from the second, a stack.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastPile(): ReactNode {
  const [count, setCount] = useState(1);
  return (
    <Button
      onClick={() => {
        toast({ title: `File ${count} uploaded`, variant: "success" });
        setCount(count + 1);
      }}
    >
      Upload a file
    </Button>
  );
}

export { ToastPile };
