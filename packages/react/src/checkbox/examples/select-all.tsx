"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A chapter of a book. */
type Chapter = "one" | "three" | "two";

const CHAPTERS: readonly Chapter[] = ["one", "two", "three"];

/** Whether all items of a list are selected, none, or some: the state of the select-all checkbox. */
function allOf(chosen: number, total: number): boolean | "indeterminate" {
  if (chosen === 0) {
    return false;
  }
  return chosen === total ? true : "indeterminate";
}

/** A select-all checkbox, indeterminate while some options are checked: a click checks them all, and the next click clears them. */
function CheckboxSelectAll(): ReactNode {
  const [chosen, setChosen] = useState<Chapter[]>(["one"]);
  return (
    <div className="grid w-full max-w-80">
      <Checkbox
        checked={allOf(chosen.length, CHAPTERS.length)}
        label="All chapters"
        onCheckedChange={(checked: boolean) => {
          setChosen(checked ? [...CHAPTERS] : []);
        }}
      />
      <CheckboxGroup
        className="ps-6.5"
        label="Chapters"
        labelHidden
        onValueChange={setChosen}
        options={[
          { label: "Chapter 1", value: "one" },
          { label: "Chapter 2", value: "two" },
          { label: "Chapter 3", value: "three" },
        ]}
        value={chosen}
      />
    </div>
  );
}

export { CheckboxSelectAll };
