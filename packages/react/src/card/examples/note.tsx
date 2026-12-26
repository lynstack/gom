import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A card groups one item: here a note, with its heading, its text and its actions. */
function CardNote(): ReactNode {
  return (
    <Card className="grid w-full max-w-96 gap-3">
      <div className="grid gap-1">
        <h3 className="text-base font-semibold">Meeting notes</h3>
        <p className="text-sm text-muted-foreground">
          Edited 2 hours ago. Shared with 3 people.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="primary">
          Open
        </Button>
        <Button size="sm" variant="outline">
          Share
        </Button>
      </div>
    </Card>
  );
}

export { CardNote };
