"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PopoverSize } from "@lynstack/gom-react/popover";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a panel that its playground sets. */
type Shown = Readonly<{
  align: "end" | "start";
  description: string;
  side: "bottom" | "top";
  size: PopoverSize;
  title: string;
}>;

const OPENS: Shown = {
  align: "start",
  description: "They apply from the next sentence.",
  side: "bottom",
  size: "md",
  title: "Reading",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { align, description, side, size, title } = props.shown;
  return (
    <Panel
      align={align}
      closeLabel="Close"
      description={wordsOf(description)}
      side={side}
      size={size}
      title={title}
      trigger={<Button variant="outline">Reading</Button>}
    >
      <p className="text-sm/6">What a panel holds is the app’s own.</p>
    </Panel>
  );
}

/** The playground of Panel: its button opens it, in a sheet on a narrow screen. */
function PanelPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'closeLabel="Close"',
        'trigger={<Button variant="outline">Reading</Button>}',
      ]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Panel"
    />
  );
}

export { PanelPlayground };
