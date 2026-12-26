"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** What not to do: tabs that pick a value. No panel changes, and a form cannot submit the selected tab. */
function TabsValues(): ReactNode {
  const [speed, setSpeed] = useState("normal");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setSpeed} value={speed}>
      <TabList label="Reading speed">
        <Tab value="slow">Slow</Tab>
        <Tab value="normal">Normal</Tab>
        <Tab value="fast">Fast</Tab>
      </TabList>
      <TabPanel value="slow">
        <p className="text-sm text-muted-foreground">The voice reads slowly.</p>
      </TabPanel>
      <TabPanel value="normal">
        <p className="text-sm text-muted-foreground">
          The voice reads at its own speed.
        </p>
      </TabPanel>
      <TabPanel value="fast">
        <p className="text-sm text-muted-foreground">The voice reads fast.</p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsValues };
