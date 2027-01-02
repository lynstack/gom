"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

/** The commands of the app, by their `value`. */
const LABELS: Readonly<Record<string, string>> = {
  create: "Create a project",
  dark: "Switch to dark mode",
  import: "Import a file",
  invite: "Invite a person",
};

/** The last two commands stay first. */
const KEPT = 2;

/** The commands that were run last come first, in a group of their own, and are left out of the other. */
function CommandPaletteRecent(): ReactNode {
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<readonly string[]>(["invite"]);

  function itemOf(value: string): CommandPaletteItem {
    return {
      label: LABELS[value] ?? value,
      onSelect: (): void => {
        const others = recent.filter((one) => one !== value);
        setRecent([value, ...others].slice(0, KEPT));
      },
      value,
    };
  }

  const rest = Object.keys(LABELS).filter((value) => !recent.includes(value));
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Run a command
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText="No command found"
        items={[
          { items: recent.map((value) => itemOf(value)), label: "Recent" },
          { items: rest.map((value) => itemOf(value)), label: "Commands" },
        ]}
        label="Run a command"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type a command"
        resultsText={(count: number) => `${count} commands found`}
      />
    </>
  );
}

export { CommandPaletteRecent };
