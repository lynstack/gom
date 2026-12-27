"use client";

import type { ReactElement, ReactNode } from "react";
import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import { checkIcon, copyIcon } from "@/chrome/icons.tsx";
import { Card } from "@lynstack/gom-react/card";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { useCopy } from "@/code/use-copy.ts";
import { useState } from "react";

/** The package that an app installs. */
const PACKAGE_NAME = "@lynstack/gom-react";

/** How each package manager installs a package: its name, and its command before the package's. */
const MANAGERS = [
  { adds: "pnpm add", name: "pnpm" },
  { adds: "npm install", name: "npm" },
  { adds: "yarn add", name: "yarn" },
  { adds: "bun add", name: "bun" },
] as const;

/** The command of one package manager, with the button that copies it. */
function commandOf(
  manager: (typeof MANAGERS)[number],
  copy: Copies,
): ReactElement {
  const command = `${manager.adds} ${PACKAGE_NAME}`;
  return (
    <TabPanel
      className="flex items-center gap-2 py-2 ps-4 pe-2"
      key={manager.name}
      value={manager.name}
    >
      <code className="min-w-0 flex-1 overflow-x-auto py-2 font-mono text-[0.8125rem]/6 whitespace-nowrap">
        <span aria-hidden="true" className="text-muted-foreground select-none">
          ${" "}
        </span>
        {command}
      </code>
      <IconButton
        label={copy.copied ? "Copied" : "Copy the command"}
        onClick={() => {
          copy.copy(command);
        }}
        size="sm"
        variant="ghost"
      >
        {copy.copied ? checkIcon() : copyIcon()}
      </IconButton>
    </TabPanel>
  );
}

/** What copies a command, and whether it has just done so. */
type Copies = ReturnType<typeof useCopy>;

/**
 * The command that installs the library, for each package manager
 * behind its tab, with a button that copies it.
 */
function InstallCard(props: { readonly children?: ReactNode }): ReactNode {
  const [manager, setManager] = useState<string>(MANAGERS[0].name);
  const copy = useCopy("Copied the command");
  const tabs = MANAGERS.map((one: (typeof MANAGERS)[number]) => (
    <Tab key={one.name} value={one.name}>
      {one.name}
    </Tab>
  ));
  return (
    <Card padding="none">
      <Tabs onValueChange={setManager} value={manager}>
        <TabList className="px-2" label="Package manager">
          {tabs}
        </TabList>
        {MANAGERS.map((one: (typeof MANAGERS)[number]) => commandOf(one, copy))}
      </Tabs>
      {props.children}
    </Card>
  );
}

export { InstallCard };
