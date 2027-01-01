"use client";

import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { announce } from "@lynstack/gom-react/announce";
import { useState } from "react";

const VOICES = ["Ava", "Lan", "Minh", "Sam", "Tâm"] as const;

/** The voices whose name has what is typed. */
function voicesFor(text: string): readonly string[] {
  const typed = text.trim().toLowerCase();
  return VOICES.filter((voice) => voice.toLowerCase().includes(typed));
}

/** A list that is filtered as the user types. Screen readers hear how many are left. */
function SearchFieldFiltersAList(): ReactNode {
  const [text, setText] = useState("");
  const found = voicesFor(text);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchField
        label="Search voices"
        onValueChange={(next) => {
          setText(next);
          announce(`${voicesFor(next).length} voices`);
        }}
        placeholder="Name of a voice"
        value={text}
      />
      <ul className="grid gap-1 px-3 text-sm/6">
        {found.map((voice) => (
          <li key={voice}>{voice}</li>
        ))}
        {found.length === 0 && (
          <li className="text-muted-foreground">No voice found</li>
        )}
      </ul>
    </div>
  );
}

export { SearchFieldFiltersAList };
