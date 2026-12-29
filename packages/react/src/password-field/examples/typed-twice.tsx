"use client";

import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";

/** Not to do: a second field for the same password. The button that shows it lets the user check what they typed. */
function PasswordFieldTypedTwice(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <PasswordField
        autoComplete="new-password"
        hideLabel="Hide password"
        label="New password"
        name="password"
        showLabel="Show password"
      />
      <PasswordField
        autoComplete="new-password"
        hideLabel="Hide the repeated password"
        label="Repeat the password"
        name="repeated"
        showLabel="Show the repeated password"
      />
    </div>
  );
}

export { PasswordFieldTypedTwice };
