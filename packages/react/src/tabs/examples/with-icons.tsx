"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** Your own line icon, 16 px, hidden from screen readers: the text is the tab's accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const SLIDERS = "M2.5 5h6M11.5 5h2M2.5 11h2M7.5 11h6M8.5 3.5v3M4.5 9.5v3";
const PEOPLE =
  "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM2 13c.3-2 1.9-3.25 4-3.25S9.7 11 10 13M11 7.25a2 2 0 0 0 0-4M12 9.9c1.1.4 1.8 1.4 2 3.1";
const BELL =
  "M4 11.5V7a4 4 0 0 1 8 0v4.5l1 1H3l1-1ZM6.75 13.75a1.25 1.25 0 0 0 2.5 0";

/** Tabs with an icon before the label, and one that is disabled until it has content. */
function TabsWithIcons(): ReactNode {
  const [part, setPart] = useState("general");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings of the voice">
        <Tab value="general">{icon(SLIDERS)}General</Tab>
        <Tab value="members">{icon(PEOPLE)}Members</Tab>
        <Tab disabled value="notices">
          {icon(BELL)}Notifications
        </Tab>
      </TabList>
      <TabPanel value="general">
        <p className="text-sm text-muted-foreground">
          The name of the voice, its language and how fast it reads.
        </p>
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
      <TabPanel value="notices">
        <p className="text-sm text-muted-foreground">
          Nothing to set yet: no one else uses this voice.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsWithIcons };
