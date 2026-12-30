"use client";

import { Combobox, MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { useState } from "react";

/** The languages, in the order they are shown. */
const LANGUAGES: readonly ComboboxOption[] = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** What a screen reader says after a search. */
function found(count: number): string {
  return `${count} languages found`;
}

/** The name of the button that removes a language. */
function removing(label: string): string {
  return `Remove ${label}`;
}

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
 * Two comboboxes in a natively submitted form. The form submits each
 * selected value under the `name`, and the browser blocks the submission
 * while a required one has none. Your app keeps the values, so it clears
 * them when the form is reset.
 */
function ComboboxInAForm(): ReactNode {
  const [spoken, setSpoken] = useState<string>();
  const [subtitles, setSubtitles] = useState<string[]>([]);
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget)];
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form
      className="grid w-full max-w-80 gap-4"
      onReset={() => {
        setSpoken(undefined);
        setSubtitles([]);
      }}
      onSubmit={send}
    >
      <Combobox
        emptyText="No language found"
        label="Spoken language (required)"
        name="spoken"
        onValueChange={setSpoken}
        options={LANGUAGES}
        placeholder="Search for a language"
        required
        resultsText={found}
        value={spoken}
      />
      <MultiCombobox
        emptyText="No language found"
        label="Subtitles"
        name="subtitles"
        onValueChange={setSubtitles}
        options={LANGUAGES}
        placeholder="Search for a language"
        removeLabel={removing}
        resultsText={found}
        value={subtitles}
      />
      {actions()}
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { ComboboxInAForm };
