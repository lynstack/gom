import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A header bar above the card's content: the card has no padding, and each section sets its own. */
function CardWithABar(): ReactNode {
  return (
    <Card className="w-full max-w-96" padding="none">
      <div className="flex items-center justify-between gap-2 border-b border-border py-2 ps-4 pe-2">
        <h3 className="text-sm font-semibold">Meeting notes</h3>
        <Button size="xs" variant="ghost">
          Copy
        </Button>
      </div>
      <p className="p-4 text-sm">
        The team agreed to ship the new editor in January, after one more round
        of tests.
      </p>
    </Card>
  );
}

export { CardWithABar };
