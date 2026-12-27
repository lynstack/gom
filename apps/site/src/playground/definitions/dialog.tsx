"use client";

import { Dialog, DialogBody } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { DialogSize } from "@lynstack/gom-react/dialog";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a dialog that its playground sets. */
type Shown = Readonly<{
  closeOnOutsideClick: boolean;
  description: string;
  open: boolean;
  role: "alertdialog" | "dialog";
  size: DialogSize;
  title: string;
}>;

const OPENS: Shown = {
  closeOnOutsideClick: true,
  description: "This name appears in your list of voices.",
  open: false,
  role: "dialog",
  size: "md",
  title: "Rename the voice",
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
        Open the dialog
      </Button>
      <Dialog
        closeLabel="Close"
        closeOnOutsideClick={shown.closeOnOutsideClick}
        description={wordsOf(shown.description)}
        onOpenChange={setOpen}
        open={shown.open}
        role={shown.role}
        size={shown.size}
        title={shown.title}
      >
        <DialogBody>Close the dialog to change another prop.</DialogBody>
      </Dialog>
    </>
  );
}

/** The playground of Dialog: its button, or the control of `open`, opens it with the props that are set. */
function DialogPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['closeLabel="Close"', "onOpenChange={setOpen}"]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Dialog"
    />
  );
}

export { DialogPlayground };
