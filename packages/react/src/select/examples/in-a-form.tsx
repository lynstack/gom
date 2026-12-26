"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Select } from "@lynstack/gom-react/select";
import type { SelectOption } from "@lynstack/gom-react/select";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** The languages, in the order they are shown. */
const LANGUAGES: readonly SelectOption<Language>[] = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** The two buttons of the form: one submits it, the other resets it. */
function actions(): ReactNode {
  return (
    <div className="flex gap-2">
      <Button type="submit" variant="primary">
        Save
      </Button>
      <Button type="reset">Reset</Button>
    </div>
  );
}

/**
 * A text field and a select in one row of a natively submitted form: the
 * two have the same height. The form submits the selected value under
 * the select's `name`, and the browser blocks the submission while
 * nothing is selected. Your app keeps the value, so it clears it when
 * the form is reset.
 */
function SelectInAForm(): ReactNode {
  const [language, setLanguage] = useState<Language>();
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  function reset(): void {
    setLanguage(undefined);
  }

  return (
    <form
      className="grid w-full max-w-md gap-4"
      onReset={reset}
      onSubmit={send}
    >
      <div className="flex min-w-0 items-end gap-2">
        <TextField
          className="min-w-0 flex-1"
          defaultValue="Sam’s voice"
          label="Voice name"
          name="name"
        />
        <Select
          className="w-44"
          label="Language (required)"
          name="language"
          onValueChange={setLanguage}
          options={LANGUAGES}
          placeholder="Choose"
          required
          value={language}
        />
      </div>
      {actions()}
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { SelectInAForm };
