"use client";

import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { DialogProps } from "@lynstack/gom-react/dialog";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { Textarea } from "@lynstack/gom-react/textarea";

/** What a CancelsInside takes: the parts of a Dialog or of a Sheet. */
interface CancelsInsideProps {
  readonly body: (props: { readonly children: ReactNode }) => ReactNode;
  /** A Dialog or a Sheet, which take the same of what this case hands them. */
  readonly overlay: (
    props: Pick<
      DialogProps,
      | "children"
      | "closeLabel"
      | "finalFocus"
      | "onEscapeKeyDown"
      | "onOpenChange"
      | "open"
      | "title"
    >,
  ) => ReactNode;
}

/**
 * A page with a text, and what a button opens over it: a field that the
 * first Escape empties, and the second closes with what it stands in.
 * The focus then goes to the text, and not back to the button.
 */
function CancelsInside(props: CancelsInsideProps): ReactNode {
  const { body: Body, overlay: Overlay } = props;
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const text = useRef<HTMLTextAreaElement>(null);
  const field = (
    <TextField label="Ghi chú" onValueChange={setNote} value={note} />
  );
  return (
    <div className="grid w-full max-w-72 gap-3">
      <Textarea label="Văn bản" ref={text} />
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Thêm ghi chú
      </Button>
      <Overlay
        closeLabel="Đóng"
        finalFocus={() => text.current}
        onEscapeKeyDown={(event: Pick<KeyboardEvent, "preventDefault">) => {
          if (note !== "") {
            event.preventDefault();
            setNote("");
          }
        }}
        onOpenChange={setOpen}
        open={open}
        title="Ghi chú cho bản ghi"
      >
        <Body>{field}</Body>
      </Overlay>
    </div>
  );
}

export { CancelsInside };
