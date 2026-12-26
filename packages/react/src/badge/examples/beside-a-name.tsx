import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** A badge labels the item next to it: here, the status of each file in a list. */
function BadgeBesideAName(): ReactNode {
  return (
    <ul className="grid w-full max-w-80 gap-3 text-sm">
      <li className="flex items-center justify-between gap-3">
        December report
        <Badge variant="success">Saved</Badge>
      </li>
      <li className="flex items-center justify-between gap-3">
        Meeting notes
        <Badge>Draft</Badge>
      </li>
      <li className="flex items-center justify-between gap-3">
        Lease agreement
        <Badge variant="warning">Expires soon</Badge>
      </li>
    </ul>
  );
}

export { BadgeBesideAName };
