"use client";

import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { useState } from "react";

/** A search that is waiting for its results: a spinner at the end of the field. */
function SearchFieldBusy(): ReactNode {
  const [text, setText] = useState("teapot");
  return (
    <SearchField
      busy
      className="w-full max-w-80"
      label="Search orders"
      onValueChange={setText}
      value={text}
    />
  );
}

export { SearchFieldBusy };
