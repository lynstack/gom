import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** A text input that shares its frame with its actions: the card is the input's border, and shows its focus ring. */
function CardAroundAField(): ReactNode {
  return (
    <Card className="grid w-full max-w-96 gap-2" padding="sm" variant="field">
      <textarea
        aria-label="New note"
        className="min-h-24 resize-none bg-transparent text-sm/6 outline-none placeholder:text-muted-foreground pointer-coarse:text-base/7"
        placeholder="Write or paste a note"
      />
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="ghost">
          Attach a file
        </Button>
        <Button size="sm" variant="primary">
          Save
        </Button>
      </div>
    </Card>
  );
}

export { CardAroundAField };
