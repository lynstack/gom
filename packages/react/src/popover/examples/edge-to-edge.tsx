import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";

/** Who has opened the page, with when. */
const VISITS = [
  ["Lan", "2 minutes ago"],
  ["Minh", "1 hour ago"],
  ["Hoa", "Yesterday"],
] as const;

/** One row: a name, and when. The line over it goes from edge to edge. */
function rowOf([name, when]: (typeof VISITS)[number]): ReactElement {
  return (
    <li
      className="flex justify-between gap-3 border-t border-border px-4 py-2.5"
      key={name}
    >
      {name}
      <span className="text-muted-foreground">{when}</span>
    </li>
  );
}

/** A popover as wide as its content, with no arrow and no padding, so that the lines between its rows go from edge to edge. */
function PopoverEdgeToEdge(): ReactNode {
  return (
    <Popover
      arrow={false}
      padding="none"
      size="fit"
      title="Opened by"
      trigger={<Button variant="outline">3 visits</Button>}
    >
      <ul className="w-64">
        {VISITS.map((visit: (typeof VISITS)[number]) => rowOf(visit))}
      </ul>
    </Popover>
  );
}

export { PopoverEdgeToEdge };
