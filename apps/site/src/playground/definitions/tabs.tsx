"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import type { TabsOrientation } from "@lynstack/gom-react/tabs";

/** The props of tabs that their playground sets. `value` is set by the tabs themselves. */
type Shown = Readonly<{ orientation: TabsOrientation; value: string }>;

const OPENS: Shown = { orientation: "horizontal", value: "general" };

/** The tabs of the playground, each over its panel. */
function parts(): ReactNode {
  return (
    <>
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
      </TabList>
      <TabPanel value="general">
        The name of the voice, and its language.
      </TabPanel>
      <TabPanel value="members">Who can listen, and who can edit.</TabPanel>
    </>
  );
}

function preview(props: PreviewProps<Shown>): ReactNode {
  return (
    <Tabs
      className="w-full max-w-sm text-sm/6"
      onValueChange={(next: string) => {
        props.change("value", next);
      }}
      orientation={props.shown.orientation}
      value={props.shown.value}
    >
      {parts()}
    </Tabs>
  );
}

/** The playground of Tabs. */
function TabsPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["onValueChange={setValue}", "value={value}"]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Tabs"
    />
  );
}

export { TabsPlayground };
