"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** A controlled text area with a label, a description and a placeholder: the app keeps the value in state and updates it on each change. */
function TextareaWithDescription(): ReactNode {
  const [message, setMessage] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        description="The person reads this before they listen."
        label="Message"
        onValueChange={setMessage}
        placeholder="Hi Lan, here is the recording."
        value={message}
      />
    </div>
  );
}

export { TextareaWithDescription };
