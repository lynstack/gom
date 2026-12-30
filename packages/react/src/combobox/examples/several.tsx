"use client";

import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** One person: the email address shows under the name, and as a keyword it finds the person too. */
function person(label: string, email: string): ComboboxOption {
  return { description: email, keywords: [email], label, value: email };
}

/** The people who can be invited, in the order of their names. */
const PEOPLE: readonly ComboboxOption[] = [
  person("Ava Martin", "ava@example.com"),
  person("Đỗ Gia Bảo", "bao@example.com"),
  person("Nguyễn Ánh Lan", "lan@example.com"),
  person("Trần Đức Minh", "minh@example.com"),
  person("Lê Thị Ngọc", "ngoc@example.com"),
  person("Sam Wilson", "sam@example.com"),
];

/** Several people, each a chip in the box. The list stays open, so that the user selects the next one at once. */
function ComboboxSeveral(): ReactNode {
  const [people, setPeople] = useState(["lan@example.com", "sam@example.com"]);
  return (
    <div className="grid w-full max-w-96 gap-4">
      <MultiCombobox
        description="They can read and comment."
        emptyText="No one found"
        label="Invite people"
        onValueChange={setPeople}
        options={PEOPLE}
        placeholder="Name or email"
        removeLabel={(name: string) => `Remove ${name}`}
        resultsText={(count: number) => `${count} people found`}
        value={people}
      />
    </div>
  );
}

export { ComboboxSeveral };
