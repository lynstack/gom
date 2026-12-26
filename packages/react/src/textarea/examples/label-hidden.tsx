"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** A text area with a visually hidden label: the button under it says "Comment", so the label passes the same text to screen readers. */
function TextareaLabelHidden(): ReactNode {
  const [comment, setComment] = useState("");
  return (
    <div className="grid w-full max-w-80 justify-items-end gap-2">
      <Textarea
        className="w-full"
        label="Comment"
        labelHidden
        onValueChange={setComment}
        placeholder="Looks good to me."
        value={comment}
      />
      <Button>Comment</Button>
    </div>
  );
}

export { TextareaLabelHidden };
