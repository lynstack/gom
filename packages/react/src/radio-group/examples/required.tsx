"use client";

import { Button } from "@lynstack/gom-react/button";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A natively submitted form with a required group that starts with nothing selected: the browser blocks submission until the user selects an option. */
function RadioGroupRequired(): ReactNode {
  const [audience, setAudience] = useState<Audience>();
  return (
    <form action="#props" className="grid w-full max-w-80 gap-4">
      <RadioGroup
        label="Who can listen"
        name="audience"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          { label: "People with the link", value: "link" },
          { label: "Everyone", value: "everyone" },
        ]}
        required
        value={audience}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Share the recording
      </Button>
    </form>
  );
}

export { RadioGroupRequired };
