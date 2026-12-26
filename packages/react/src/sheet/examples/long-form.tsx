"use client";

import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** The questions of the form, one field for each. */
const ASKED = [
  "Voice name",
  "Language",
  "Reads as",
  "Owner",
  "Folder",
  "Notes",
];

/** What the user typed, by question. */
type Answers = Readonly<Record<string, string>>;

/** The form: more fields than a sheet shows at once. */
function form(answers: Answers, answer: (next: Answers) => void): ReactNode {
  return (
    <SheetBody>
      <div className="grid gap-4">
        {ASKED.map((label: string) => (
          <TextField
            key={label}
            label={label}
            onValueChange={(value: string) => {
              answer({ ...answers, [label]: value });
            }}
            value={answers[label] ?? ""}
          />
        ))}
      </div>
    </SheetBody>
  );
}

/** The one action, full width. */
function action(): ReactNode {
  return (
    <SheetFooter>
      <Button className="flex-1" variant="primary">
        Save the voice
      </Button>
    </SheetFooter>
  );
}

/** What not to do: a long form in a sheet. A sheet is for a short task, and this one must be scrolled to be filled in. */
function SheetLongForm(): ReactNode {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Set up a voice
      </Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Set up a voice"
      >
        {form(answers, setAnswers)}
        {action()}
      </Sheet>
    </>
  );
}

export { SheetLongForm };
