"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A text field whose placeholder replaces its label, which a form should avoid: once the user types, nothing visible says what the field is for. */
function TextFieldPlaceholderAsLabel(): ReactNode {
  const [name, setName] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        label="Voice name"
        labelHidden
        onValueChange={setName}
        placeholder="Voice name"
        value={name}
      />
    </div>
  );
}

export { TextFieldPlaceholderAsLabel };
