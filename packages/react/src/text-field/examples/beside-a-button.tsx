"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** Two text fields and a button in one row, aligned at the bottom: a text field is as tall as a button of size `md`. */
function TextFieldBesideAButton(): ReactNode {
  const [written, setWritten] = useState("");
  const [spoken, setSpoken] = useState("");
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="Written as"
        onValueChange={setWritten}
        placeholder="Huawei"
        value={written}
      />
      <TextField
        className="min-w-0 flex-1"
        label="Read as"
        onValueChange={setSpoken}
        placeholder="wah-way"
        value={spoken}
      />
      <Button>Add</Button>
    </div>
  );
}

export { TextFieldBesideAButton };
