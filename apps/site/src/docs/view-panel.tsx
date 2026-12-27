"use client";

import type { ReactNode } from "react";
import { TabPanel } from "@lynstack/gom-react/tabs";

/**
 * One view of a component's page, under its tab. Its name is on what it
 * holds, so that a link finds the view of a heading that is hidden.
 */
function ViewPanel(props: {
  readonly children: ReactNode;
  readonly name: string;
}): ReactNode {
  return (
    <TabPanel value={props.name}>
      <div className="[&>:first-child]:mt-2" data-view={props.name}>
        {props.children}
      </div>
    </TabPanel>
  );
}

export { ViewPanel };
