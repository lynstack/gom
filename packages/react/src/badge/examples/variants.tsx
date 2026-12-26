import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Each variant, which sets the meaning of the badge. */
function BadgeVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="neutral">Draft</Badge>
      <Badge variant="primary">View only</Badge>
      <Badge variant="success">Saved</Badge>
      <Badge variant="warning">Expires soon</Badge>
      <Badge variant="destructive">Deleted</Badge>
    </div>
  );
}

export { BadgeVariants };
