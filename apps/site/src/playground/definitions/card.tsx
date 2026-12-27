"use client";

import type { CardPadding, CardVariant } from "@lynstack/gom-react/card";
import { Card } from "@lynstack/gom-react/card";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a card that its playground sets. */
type Shown = Readonly<{ padding: CardPadding; variant: CardVariant }>;

const OPENS: Shown = { padding: "md", variant: "plain" };

function preview(props: PreviewProps<Shown>): ReactNode {
  const { padding, variant } = props.shown;
  return (
    <Card className="w-full max-w-xs" padding={padding} variant={variant}>
      <p className="text-sm font-semibold">Meeting notes</p>
      <p className="text-sm/6 text-muted-foreground">
        Edited 2 hours ago. Shared with 3 people.
      </p>
    </Card>
  );
}

/** The playground of Card. What a card holds is the app's own. */
function CardPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Card"
    />
  );
}

export { CardPlayground };
