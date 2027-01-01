"use client";

import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** What not to do: a search field for a value that a form saves. */
function SearchFieldInAForm(): ReactNode {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField label="Name" onValueChange={setName} value={name} />
      <SearchField
        label="City"
        onValueChange={setCity}
        placeholder="City"
        value={city}
      />
    </div>
  );
}

export { SearchFieldInAForm };
