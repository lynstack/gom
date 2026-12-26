"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Whether the app sends notices. */
type Notices = "off" | "on";

/** A radio group for an on/off setting, which a form should avoid: one setting that is on or off is a Switch, which takes one click. */
function RadioGroupYesOrNo(): ReactNode {
  const [notices, setNotices] = useState<Notices>("on");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        label="Notifications"
        onValueChange={setNotices}
        options={[
          { label: "On", value: "on" },
          { label: "Off", value: "off" },
        ]}
        value={notices}
      />
    </div>
  );
}

export { RadioGroupYesOrNo };
