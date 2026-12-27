"use client";

import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import type { SpinnerSize } from "@lynstack/gom-react/spinner";

/** The props of a spinner that its playground sets. */
type Shown = Readonly<{ size: SpinnerSize }>;

const OPENS: Shown = { size: "lg" };

function preview(props: PreviewProps<Shown>): ReactNode {
  return <Spinner size={props.shown.size} />;
}

/** The playground of Spinner. */
function SpinnerPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="Spinner"
    />
  );
}

export { SpinnerPlayground };
