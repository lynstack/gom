import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** The five sizes: 28, 32, 36, 40 and 48 px tall. */
function ButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="compact">Compact</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

export { ButtonSizes };
