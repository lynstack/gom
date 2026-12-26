import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** What not to do: a message the user must read, in a card. A card has no icon and no color that convey its meaning. */
function CardForAMessage(): ReactNode {
  return (
    <Card className="w-full max-w-96 text-sm">
      This link stops working in 2 days. People who have it will no longer be
      able to open the note.
    </Card>
  );
}

export { CardForAMessage };
