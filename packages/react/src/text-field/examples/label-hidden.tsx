"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A text field with a visually hidden label: the button beside it says "Search", so the label passes the same text to screen readers. */
function TextFieldLabelHidden(): ReactNode {
  const [query, setQuery] = useState("");
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="Search"
        labelHidden
        onValueChange={setQuery}
        placeholder="Sam's voice"
        type="search"
        value={query}
      />
      <Button>Search</Button>
    </div>
  );
}

export { TextFieldLabelHidden };
