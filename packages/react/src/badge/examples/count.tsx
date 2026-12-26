import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** A count with visually hidden text, which tells a screen reader what it counts. */
function BadgeCount(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>
        3<span className="sr-only"> notes</span>
      </Badge>
      <Badge variant="primary">
        12<span className="sr-only"> new messages</span>
      </Badge>
      <Badge variant="destructive">
        99+<span className="sr-only"> errors</span>
      </Badge>
    </div>
  );
}

export { BadgeCount };
