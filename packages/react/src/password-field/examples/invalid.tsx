"use client";

import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** The fewest characters that this app takes. */
const LEAST = 12;

/** The rule stands in the description before the user types, and the error says what is wrong. */
function PasswordFieldInvalid(): ReactNode {
  const [password, setPassword] = useState("too-short");
  return (
    <PasswordField
      autoComplete="new-password"
      className="w-full max-w-80"
      description="At least 12 characters."
      error={
        password.length < LEAST ? "This password is too short." : undefined
      }
      hideLabel="Hide password"
      label="New password"
      onValueChange={setPassword}
      showLabel="Show password"
      value={password}
    />
  );
}

export { PasswordFieldInvalid };
