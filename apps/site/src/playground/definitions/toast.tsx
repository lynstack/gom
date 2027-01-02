"use client";

import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import type { ToastVariant } from "@lynstack/gom-react/toast";
import { toast } from "@lynstack/gom-react/toast";
import { wordsOf } from "@/playground/words-of.ts";

/** The options of a toast that its playground sets. */
type Shown = Readonly<{
  description: string;
  title: string;
  variant: ToastVariant;
}>;

const OPENS: Shown = {
  description: "",
  title: "Changes saved",
  variant: "success",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { description, title, variant } = props.shown;
  return (
    <Button
      onClick={() => {
        toast({ description: wordsOf(description), title, variant });
      }}
    >
      Show the toast
    </Button>
  );
}

/** The playground of `toast`: its button shows a toast with the options that are set. */
function ToastPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      called
      controls={props.controls}
      fixed={[]}
      opens={OPENS}
      preview={preview}
      tag="toast"
    />
  );
}

export { ToastPlayground };
