"use client";

import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import { Popover } from "@lynstack/gom-react/popover";
import type { PopoverSize } from "@lynstack/gom-react/popover";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a popover that its playground sets. */
type Shown = Readonly<{
  align: "end" | "start";
  description: string;
  side: "bottom" | "top";
  size: PopoverSize;
  title: string;
}>;

const OPENS: Shown = {
  align: "start",
  description: "These apply at once.",
  side: "bottom",
  size: "md",
  title: "Reading",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { align, description, side, size, title } = props.shown;
  return (
    <Popover
      align={align}
      description={wordsOf(description)}
      side={side}
      size={size}
      title={wordsOf(title)}
      trigger={<Button variant="outline">Reading</Button>}
    >
      <p className="text-sm/6">What a popover holds is the app’s own.</p>
    </Popover>
  );
}

/** The playground of Popover: its button opens it with the props that are set. */
function PopoverPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['trigger={<Button variant="outline">Reading</Button>}']}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Popover"
    />
  );
}

export { PopoverPlayground };
