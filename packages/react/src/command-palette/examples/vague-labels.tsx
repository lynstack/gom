"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

function run(): void {
  // Your app does what the label should have said.
}

/** What not to do: labels that name a thing. "Dark mode" may turn it on, turn it off, or open its settings. */
function CommandPaletteVagueLabels(): ReactNode {
  const [open, setOpen] = useState(false);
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
          { label: "Project", onSelect: run, value: "project" },
          { label: "File", onSelect: run, value: "file" },
          { label: "Dark mode", onSelect: run, value: "dark" },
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

export { CommandPaletteVagueLabels };
