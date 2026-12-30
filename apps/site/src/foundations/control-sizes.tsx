import type { ReactElement, ReactNode } from "react";
import { Figure } from "@/foundations/figure.tsx";

/** The heights of a control, each drawn at its own size with the corner that follows it. */
const HEIGHTS = [
  { box: "h-7 rounded-sm", name: "xs", px: 28 },
  { box: "h-8 rounded-md", name: "sm", px: 32 },
  { box: "h-9 rounded-md", name: "compact", px: 36 },
  { box: "h-10 rounded-lg", name: "md", px: 40 },
  { box: "h-12 rounded-xl", name: "lg", px: 48 },
] as const;

/** One height: a bar as tall as the control, beside a rule that measures it, over its name. */
function heightOf(height: (typeof HEIGHTS)[number]): ReactElement {
  return (
    <li
      className="grid justify-items-center gap-2.5"
      data-height={height.name}
      key={height.name}
    >
      <span className="flex items-stretch gap-2">
        <span
          className={`w-20 border border-primary bg-primary/10 sm:w-24 ${height.box}`}
        />
        <span className="w-1.5 border-y border-e border-input" />
      </span>
      <span className="text-center font-mono text-xs/5">
        <span className="block font-medium">{height.name}</span>
        <span className="text-muted-foreground">{height.px} px</span>
      </span>
    </li>
  );
}

/** The heights of a control, drawn to scale: one CSS pixel of the page for each pixel. */
function ControlSizes(): ReactNode {
  return (
    <Figure
      caption="The heights, drawn to scale. xs and compact are for buttons alone; a text field starts at sm."
      name="control-sizes"
    >
      <ul className="flex flex-wrap items-end justify-center gap-x-8 gap-y-6">
        {HEIGHTS.map((height: (typeof HEIGHTS)[number]) => heightOf(height))}
      </ul>
    </Figure>
  );
}

export { ControlSizes };
