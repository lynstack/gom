"use client";

import { Button } from "@lynstack/gom-react/button";
import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** What your app suggests. Yours comes from `crypto.getRandomValues`. */
const SUGGESTED = "copper-lantern-42-meadow";

/** The app holds `visible`, so that the password it suggests is shown for the user to keep. */
function PasswordFieldSuggested(): ReactNode {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <PasswordField
        autoComplete="new-password"
        className="min-w-0 flex-1"
        hideLabel="Hide password"
        label="New password"
        onValueChange={setPassword}
        onVisibleChange={setVisible}
        showLabel="Show password"
        value={password}
        visible={visible}
      />
      <Button
        onClick={() => {
          setPassword(SUGGESTED);
          setVisible(true);
        }}
      >
        Suggest
      </Button>
    </div>
  );
}

export { PasswordFieldSuggested };
