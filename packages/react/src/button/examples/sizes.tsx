import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** The four sizes: 28, 32, 40 and 48 px tall. */
function ButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

export { ButtonSizes };
