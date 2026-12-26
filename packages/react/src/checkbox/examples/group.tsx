"use client";

import { CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What the user can be emailed about. */
type Event = "heard" | "low" | "ready";

/** A checkbox group under one label. It is controlled: state holds the checked values, and `onValueChange` updates it. */
function CheckboxGroupExample(): ReactNode {
  const [events, setEvents] = useState<Event[]>(["ready", "low"]);
  return (
    <div className="grid w-full max-w-80">
      <CheckboxGroup
        description="You can change this at any time."
        label="Email me when"
        onValueChange={setEvents}
        options={[
          { label: "A voice is ready", value: "ready" },
          { label: "Someone listens for the first time", value: "heard" },
          {
            description: "Under a thousand characters.",
            label: "My characters run low",
            value: "low",
          },
        ]}
        value={events}
      />
    </div>
  );
}

export { CheckboxGroupExample };
