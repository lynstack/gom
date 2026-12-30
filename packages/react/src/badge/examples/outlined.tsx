import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Each variant with its edge shown, for a status among other text or on a fill of its own color. */
function BadgeOutlined(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge outlined variant="neutral">
        Draft
      </Badge>
      <Badge outlined variant="primary">
        View only
      </Badge>
      <Badge outlined variant="success">
        Saved
      </Badge>
      <Badge outlined variant="warning">
        Expires soon
      </Badge>
      <Badge outlined variant="destructive">
        Deleted
      </Badge>
    </div>
  );
}

export { BadgeOutlined };
