"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

interface Chapter {
  readonly length: string;
  readonly name: string;
}

/** The chapters of a book, each with its length. */
const CHAPTERS: readonly Chapter[] = [
  { length: "12 min", name: "Clay" },
  { length: "18 min", name: "The kiln" },
  { length: "9 min", name: "Glaze" },
];

/** Rows with a checkbox each: the row shows the name, so each checkbox hides its label. */
function CheckboxLabelHidden(): ReactNode {
  const [chosen, setChosen] = useState<readonly string[]>(["Clay"]);
  return (
    <ul className="w-full max-w-80 divide-y divide-border text-sm">
      {CHAPTERS.map(({ length, name }: Chapter) => (
        <li className="flex items-center gap-1 py-1" key={name}>
          <Checkbox
            checked={chosen.includes(name)}
            label={`Select ${name}`}
            labelHidden
            onCheckedChange={(checked: boolean) => {
              setChosen(
                checked
                  ? [...chosen, name]
                  : chosen.filter((one: string) => one !== name),
              );
            }}
          />
          <span className="grow">{name}</span>
          <span className="text-muted-foreground">{length}</span>
        </li>
      ))}
    </ul>
  );
}

export { CheckboxLabelHidden };
