"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "invited" | "link";

/** Segments that each hold a sentence, which a page should avoid: a segment is read at a glance, and these wrap or run out of room. */
function SegmentedControlLongWords(): ReactNode {
  const [audience, setAudience] = useState<Audience>("link");
  return (
    <SegmentedControl
      label="Who can listen"
      onValueChange={setAudience}
      options={[
        { label: "Everyone who has the link", value: "link" },
        { label: "Only the people I invite", value: "invited" },
      ]}
      value={audience}
    />
  );
}

export { SegmentedControlLongWords };
