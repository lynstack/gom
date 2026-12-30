"use client";

import { Badge } from "@lynstack/gom-react/badge";
import type { BadgeVariant } from "@lynstack/gom-react/badge";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a badge that its playground sets. */
type Shown = Readonly<{
  children: string;
  outlined: boolean;
  variant: BadgeVariant;
}>;

const OPENS: Shown = { children: "Saved", outlined: false, variant: "success" };

function preview(props: PreviewProps<Shown>): ReactNode {
  const { children, outlined, variant } = props.shown;
  return (
    <Badge outlined={outlined} variant={variant}>
      {children}
    </Badge>
  );
}

/** The playground of Badge. */
function BadgePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="Badge"
    />
  );
}

export { BadgePlayground };
