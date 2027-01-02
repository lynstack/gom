"use client";

import { Kbd } from "@lynstack/gom-react/kbd";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a key that its playground sets. */
type Shown = Readonly<{
  children: string;
}>;

const OPENS: Shown = {
  children: "Esc",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  return <Kbd>{props.shown.children}</Kbd>;
}

/** The playground of Kbd. */
function KbdPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="Kbd"
    />
  );
}

export { KbdPlayground };
