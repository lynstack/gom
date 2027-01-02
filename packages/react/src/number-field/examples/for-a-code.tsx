"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** What not to do: a postal code is no number. Its first zero is lost, and it is written with a mark of thousands. */
function NumberFieldForACode(): ReactNode {
  const [code, setCode] = useState<number | undefined>(Number("02134"));
  return (
    <div className="grid w-full max-w-80 gap-4">
      <NumberField
        invalidText={() => "Enter a postal code."}
        label="Postal code"
        locale="en-US"
        onValueChange={setCode}
        value={code}
      />
    </div>
  );
}

export { NumberFieldForACode };
