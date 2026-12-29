"use client";

import type { ReactElement, ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { PasswordField } from "@lynstack/gom-react/password-field";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { useState } from "react";

/** A lock, your own icon, 24 px. */
function lockIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <rect height="9.5" rx="2" width="14" x="5" y="10.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

/** Something the user must do before the page shows: the action is your own form, a field and its submit button. */
function StatusScreenLocked(): ReactNode {
  const [passphrase, setPassphrase] = useState("");
  return (
    <StatusScreen
      actions={
        <form
          className="grid w-full max-w-80 gap-3 text-start"
          onSubmit={(event: SyntheticEvent) => {
            event.preventDefault();
          }}
        >
          <PasswordField
            autoComplete="off"
            hideLabel="Hide passphrase"
            label="Passphrase"
            onValueChange={setPassphrase}
            showLabel="Show passphrase"
            value={passphrase}
          />
          <Button type="submit" variant="primary">
            Unlock
          </Button>
        </form>
      }
      description="Enter the passphrase that its owner gave you to read it."
      icon={lockIcon()}
      title="This note is locked"
      variant="primary"
    />
  );
}

export { StatusScreenLocked };
