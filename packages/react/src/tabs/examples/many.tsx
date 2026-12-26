"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** The sections of an app's settings: more tabs than fit a phone's width. */
const PARTS = [
  "General",
  "Members",
  "Notifications",
  "Billing",
  "Security",
  "Advanced",
];

/** A row of tabs wider than a phone: it scrolls horizontally, on one line. */
function TabsMany(): ReactNode {
  const [part, setPart] = useState("General");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings">
        {PARTS.map((name: string) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabList>
      {PARTS.map((name: string) => (
        <TabPanel key={name} value={name}>
          <p className="text-sm text-muted-foreground">
            What the app sets under {name}.
          </p>
        </TabPanel>
      ))}
    </Tabs>
  );
}

export { TabsMany };
