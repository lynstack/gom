"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A password: `type` masks the value, and `autoComplete` tells the browser to suggest a new one. It starts filled here, to show the dots. */
function TextFieldPassword(): ReactNode {
  const [password, setPassword] = useState("a-secret-password");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        autoComplete="new-password"
        description="At least 12 characters."
        label="Password"
        onValueChange={setPassword}
        type="password"
        value={password}
      />
    </div>
  );
}

export { TextFieldPassword };
