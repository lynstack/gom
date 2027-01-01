"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** Which orders are listed. */
type Shown = "all" | "open";

/** The row over a list: every control has the size `compact`, and a fill in place of a border. */
function SearchFieldInAToolbar(): ReactNode {
  const [text, setText] = useState("");
  const [shown, setShown] = useState<Shown>("all");
  return (
    <div className="flex w-full max-w-lg flex-wrap items-center gap-2">
      <SearchField
        className="min-w-48 flex-1"
        label="Search orders"
        onValueChange={setText}
        placeholder="Customer or item"
        size="compact"
        value={text}
      />
      <SegmentedControl
        label="Orders"
        labelHidden
        onValueChange={setShown}
        options={[
          { label: "All", value: "all" },
          { label: "Open", value: "open" },
        ]}
        size="compact"
        value={shown}
        variant="muted"
      />
      <Button size="compact" variant="secondary">
        Export
      </Button>
    </div>
  );
}

export { SearchFieldInAToolbar };
