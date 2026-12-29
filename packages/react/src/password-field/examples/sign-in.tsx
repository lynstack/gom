"use client";

import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** A password that the user has already: `autoComplete` lets the browser and a password manager fill it in. */
function PasswordFieldSignIn(): ReactNode {
  const [password, setPassword] = useState("a-secret-password");
  return (
    <PasswordField
      autoComplete="current-password"
      className="w-full max-w-80"
      hideLabel="Hide password"
      label="Password"
      onValueChange={setPassword}
      showLabel="Show password"
      value={password}
    />
  );
}

export { PasswordFieldSignIn };
