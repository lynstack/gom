import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** What not to do: a sentence in a badge. A badge is read at a glance, next to the item it labels. */
function BadgeSentence(): ReactNode {
  return (
    <Badge variant="success">
      This file was saved to your account a moment ago
    </Badge>
  );
}

export { BadgeSentence };
