"use client";

import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** The tags there are at first. */
const TAGS: readonly ComboboxOption[] = [
  { label: "Bug", value: "bug" },
  { label: "Design", value: "design" },
  { label: "Docs", value: "docs" },
];

/** Tags that the user can add to: a text that is no tag yet shows a row that creates it. Your app adds the option, and selects it. */
function ComboboxCreates(): ReactNode {
  const [tags, setTags] = useState(TAGS);
  const [selected, setSelected] = useState(["docs"]);

  function create(label: string): void {
    const value = crypto.randomUUID();
    setTags([...tags, { label, value }]);
    setSelected([...selected, value]);
  }

  return (
    <div className="grid w-full max-w-80 gap-4">
      <MultiCombobox
        create={{
          label: (text: string) => `Create “${text}”`,
          onCreate: create,
        }}
        emptyText="No tag found"
        label="Tags"
        onValueChange={setSelected}
        options={tags}
        placeholder="Search or create"
        removeLabel={(label: string) => `Remove ${label}`}
        resultsText={(count: number) => `${count} tags found`}
        value={selected}
      />
    </div>
  );
}

export { ComboboxCreates };
