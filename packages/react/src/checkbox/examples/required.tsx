"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How a voice may be used. */
type Use = "download" | "listen";

/** A natively submitted form with a required group and a required checkbox: the browser blocks submission until one use is checked and the terms are accepted. */
function CheckboxRequired(): ReactNode {
  const [uses, setUses] = useState<Use[]>([]);
  const [agreed, setAgreed] = useState(false);
  return (
    <form action="#props" className="grid w-full max-w-80 gap-3">
      <CheckboxGroup
        label="People with the link can"
        name="uses"
        onValueChange={setUses}
        options={[
          { label: "Listen", value: "listen" },
          { label: "Download", value: "download" },
        ]}
        required
        value={uses}
      />
      <Checkbox
        checked={agreed}
        label="I agree to the terms of use"
        name="agreed"
        onCheckedChange={setAgreed}
        required
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Share the voice
      </Button>
    </form>
  );
}

export { CheckboxRequired };
