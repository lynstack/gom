"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** What this form accepts as an email address: a name, an at sign, and a domain with a dot. */
const ADDRESS = /^\S+@\S+\.\S+$/u;

/** A text field is invalid while it has an `error`, which is shown under the input and read after the description. */
function TextFieldInvalid(): ReactNode {
  const [email, setEmail] = useState("sam@example");
  const wrong = !ADDRESS.test(email);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        description="We send the link to this address."
        error={wrong ? "This email address isn't valid." : undefined}
        label="Email"
        onValueChange={setEmail}
        type="email"
        value={email}
      />
    </div>
  );
}

export { TextFieldInvalid };
