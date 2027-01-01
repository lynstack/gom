"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import { useState } from "react";

/** A checkbox the user must check: the error message shows once the form was submitted without it, as here. */
function CheckboxInvalid(): ReactNode {
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(true);
  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className="grid w-full max-w-80 gap-3" noValidate onSubmit={send}>
      <Checkbox
        checked={agreed}
        error={sent && !agreed ? "Agree to the terms to go on." : undefined}
        label="I agree to the terms of use"
        onCheckedChange={setAgreed}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Create the account
      </Button>
    </form>
  );
}

export { CheckboxInvalid };
