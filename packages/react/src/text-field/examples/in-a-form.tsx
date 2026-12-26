"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** An uncontrolled form: each field has a `name` and no `value`, and the app reads them all with `FormData` on submit. */
function TextFieldInAForm(): ReactNode {
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form className="grid w-full max-w-80 gap-4" onSubmit={send}>
      <TextField defaultValue="Sam" label="Name" name="name" required />
      <TextField label="Email" name="email" type="email" />
      <div className="flex gap-2">
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset">Reset</Button>
      </div>
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { TextFieldInAForm };
