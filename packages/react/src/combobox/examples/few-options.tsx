"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** How large a page is printed. */
type Paper = "a4" | "a5" | "letter";

/** A combobox for three options, which a form should avoid: there is nothing to search for, and a phone opens its keyboard over the page. */
function ComboboxFewOptions(): ReactNode {
  const [paper, setPaper] = useState<Paper>("a4");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        emptyText="No size found"
        label="Paper size"
        onValueChange={setPaper}
        options={[
          { label: "A4", value: "a4" },
          { label: "A5", value: "a5" },
          { label: "Letter", value: "letter" },
        ]}
        resultsText={(count: number) => `${count} sizes found`}
        value={paper}
      />
    </div>
  );
}

export { ComboboxFewOptions };
