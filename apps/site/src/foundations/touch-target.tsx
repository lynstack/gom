import { Figure } from "@/foundations/figure.tsx";
import type { ReactNode } from "react";

/** A control 32 px tall in the 44 px that a touch screen gives it, drawn to scale. */
function TouchTarget(): ReactNode {
  return (
    <Figure
      caption="On a touch screen (pointer: coarse) a 32 px control grows to 44 px in each direction: the dashed square."
      className="grid justify-items-center gap-2.5"
      name="touch-target"
    >
      <span className="flex size-11 items-center justify-center rounded-lg border border-dashed border-input">
        <span className="size-8 rounded-md border border-primary bg-primary/10" />
      </span>
      <span className="font-mono text-xs/5 text-muted-foreground">
        32 px in 44 px
      </span>
    </Figure>
  );
}

export { TouchTarget };
