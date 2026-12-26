"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A controlled text field with a label, a description and a placeholder: the app keeps the value in state and updates it on each change. */
function TextFieldWithDescription(): ReactNode {
  const [name, setName] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        description="This name appears in your list of voices."
        label="Voice name"
        onValueChange={setName}
        placeholder="Sam's voice"
        value={name}
      />
    </div>
  );
}

export { TextFieldWithDescription };
