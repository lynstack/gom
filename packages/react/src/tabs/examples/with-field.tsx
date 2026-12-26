"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A field in a panel: Tab moves focus from the tab list to the field, and the typed text is kept while another tab is selected. */
function TabsWithField(): ReactNode {
  const [part, setPart] = useState("general");
  const [name, setName] = useState("Tâm’s voice");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
      </TabList>
      <TabPanel value="general">
        <TextField label="Name" onValueChange={setName} value={name} />
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsWithField };
