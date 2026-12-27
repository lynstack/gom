"use client";

import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a sheet that its playground sets. */
type Shown = Readonly<{
  closeOnOutsideClick: boolean;
  description: string;
  open: boolean;
  role: "alertdialog" | "dialog";
  title: string;
}>;

const OPENS: Shown = {
  closeOnOutsideClick: true,
  description: "Each voice reads in its own language.",
  open: false,
  role: "dialog",
  title: "Choose a voice",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  function setOpen(open: boolean): void {
    props.change("open", open);
  }
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Open the sheet
      </Button>
      <Sheet
        closeLabel="Close"
        closeOnOutsideClick={shown.closeOnOutsideClick}
        description={wordsOf(shown.description)}
        onOpenChange={setOpen}
        open={shown.open}
        role={shown.role}
        title={shown.title}
      >
        <SheetBody>Close the sheet to change another prop.</SheetBody>
      </Sheet>
    </>
  );
}

/** The playground of Sheet: its button, or the control of `open`, opens it with the props that are set. */
function SheetPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['closeLabel="Close"', "onOpenChange={setOpen}"]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Sheet"
    />
  );
}

export { SheetPlayground };
