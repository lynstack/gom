"use client";

import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Toolbar } from "@lynstack/gom-react/toolbar";
import type { ToolbarOverflow } from "@lynstack/gom-react/toolbar";

/** The props of a toolbar that its playground sets. */
type Shown = Readonly<{
  label: string;
  overflow: ToolbarOverflow;
}>;

const OPENS: Shown = {
  label: "Formatting",
  overflow: "wrap",
};

const TOOLS = ["Undo", "Redo", "Heading", "Quote", "List", "Link", "Image"];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, overflow } = props.shown;
  return (
    <div className="w-full max-w-72 rounded-xl border border-border bg-card p-1">
      <Toolbar label={label} overflow={overflow}>
        {TOOLS.map((tool: string) => (
          <Button key={tool} size="sm" variant="ghost">
            {tool}
          </Button>
        ))}
      </Toolbar>
    </div>
  );
}

/** The playground of Toolbar: in a box that is too narrow for its tools, which then wrap or scroll. */
function ToolbarPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Toolbar"
    />
  );
}

export { ToolbarPlayground };
