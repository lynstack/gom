"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** The number of lines the text area shows before its text scrolls. */
const ROWS = 8;

/** A taller text area: `rows` sets the number of lines it shows before its text scrolls. */
function TextareaRows(): ReactNode {
  const [notes, setNotes] = useState(
    "Recorded on Tuesday.\n\nThe first minutes are quiet.\nIt is clear from the fifth minute on.",
  );
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        label="Notes"
        onValueChange={setNotes}
        rows={ROWS}
        value={notes}
      />
    </div>
  );
}

export { TextareaRows };
