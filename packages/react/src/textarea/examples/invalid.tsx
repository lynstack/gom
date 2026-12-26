"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** The maximum length of a message in this form, in characters. */
const LONGEST = 80;

/** A text area is invalid while it has an `error`. The app counts the characters: the component has no counter. */
function TextareaInvalid(): ReactNode {
  const [message, setMessage] = useState(
    "Hi Lan, here is the recording of Tuesday. The first minutes are quiet, and it is clear from the fifth on.",
  );
  const over = message.length - LONGEST;
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        description="Up to 80 characters."
        error={
          over > 0 ? `This message is ${over} characters too long.` : undefined
        }
        label="Message"
        onValueChange={setMessage}
        value={message}
      />
    </div>
  );
}

export { TextareaInvalid };
