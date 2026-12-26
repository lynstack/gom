import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** A status that is still pending: the spinner is the badge's icon, at 14 px. */
function SpinnerInABadge(): ReactNode {
  return (
    <Badge>
      <Spinner size="sm" />
      Connecting
    </Badge>
  );
}

export { SpinnerInABadge };
