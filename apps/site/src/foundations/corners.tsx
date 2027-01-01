import type { ReactElement, ReactNode } from "react";
import { Figure } from "@/foundations/figure.tsx";

/** The corners, each as the class that sets it and its radius. */
const CORNERS = [
  { box: "rounded-xs", px: 4 },
  { box: "rounded-sm", px: 8 },
  { box: "rounded-md", px: 10 },
  { box: "rounded-lg", px: 12 },
  { box: "rounded-xl", px: 14 },
  { box: "rounded-2xl", px: 16 },
  { box: "rounded-3xl", px: 20 },
  { box: "rounded-4xl", px: 24 },
] as const;

/** One corner: a square with it, over the class that sets it and its radius. */
function cornerOf(corner: (typeof CORNERS)[number]): ReactElement {
  return (
    <li
      className="grid justify-items-center gap-2.5"
      data-corner={corner.box}
      key={corner.box}
    >
      <span
        className={`size-16 border border-primary bg-primary/10 ${corner.box}`}
      />
      <span className="text-center font-mono text-xs/5">
        <span className="block font-medium">{corner.box}</span>
        <span className="text-muted-foreground">{corner.px} px</span>
      </span>
    </li>
  );
}

/** The eight corners, each on a square of 64 px, drawn to scale. */
function Corners(): ReactNode {
  return (
    <Figure
      caption="The eight corners, each on a 64 px square, drawn to scale. All derive from --radius."
      name="corners"
    >
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {CORNERS.map((corner: (typeof CORNERS)[number]) => cornerOf(corner))}
      </ul>
    </Figure>
  );
}

export { Corners };
