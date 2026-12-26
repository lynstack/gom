"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** The settings of a voice with its tabs in a column, and the panel next to it. */
function TabsVertical(): ReactNode {
  const [part, setPart] = useState("general");
  return (
    <Tabs
      className="w-full max-w-md"
      onValueChange={setPart}
      orientation="vertical"
      value={part}
    >
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="notices">Notifications</Tab>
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
          When you get a letter: a recording is done, someone new is invited.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsVertical };
