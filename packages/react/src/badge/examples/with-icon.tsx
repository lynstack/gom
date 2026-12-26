import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** Your own icon, 14 px, before the label. It is hidden from screen readers: the label carries the meaning. */
function BadgeWithIcon(): ReactNode {
  return (
    <Badge variant="success">
      <svg
        aria-hidden="true"
        className="size-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 14 14"
      >
        <path d="m3 7.5 2.5 2.5L11 4.5" />
      </svg>
      Synced
    </Badge>
  );
}

export { BadgeWithIcon };
