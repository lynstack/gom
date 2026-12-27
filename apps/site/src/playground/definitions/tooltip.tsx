"use client";

import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";
import type { TooltipProps } from "@lynstack/gom-react/tooltip";

/** The props of a tooltip that its playground sets. */
type Shown = Readonly<{
  content: string;
  side: NonNullable<TooltipProps["side"]>;
}>;

const OPENS: Shown = {
  content: "Everyone with the link can read it",
  side: "top",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { content, side } = props.shown;
  return (
    <Tooltip content={content} side={side}>
      <Button variant="primary">Publish</Button>
    </Tooltip>
  );
}

/** The playground of Tooltip: rest the pointer on the button, or move the focus to it, to see it. */
function TooltipPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      inside='<Button variant="primary">Publish</Button>'
      opens={OPENS}
      preview={preview}
      tag="Tooltip"
    />
  );
}

export { TooltipPlayground };
