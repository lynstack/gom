"use client";

import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox the user must check: the error message shows once the form was submitted without it. */
function CheckboxInvalid(): ReactNode {
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(true);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Checkbox
        checked={agreed}
        error={sent && !agreed ? "Agree to the terms to go on." : undefined}
        label="I agree to the terms of use"
        onCheckedChange={setAgreed}
      />
      <Button
        className="justify-self-start"
        onClick={() => {
          setSent(true);
        }}
        variant="primary"
      >
        Create the account
      </Button>
    </div>
  );
}

export { CheckboxInvalid };
