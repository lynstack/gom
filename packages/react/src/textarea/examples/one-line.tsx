"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** A text area for a single line, which a form should avoid: a name belongs in a TextField, where Enter submits the form. */
function TextareaOneLine(): ReactNode {
  const [name, setName] = useState("Sam's voice");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea label="Voice name" onValueChange={setName} value={name} />
    </div>
  );
}

export { TextareaOneLine };
