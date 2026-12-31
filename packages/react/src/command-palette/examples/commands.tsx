"use client";

import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItemGroup } from "@lynstack/gom-react/command-palette";
import { MailIcon } from "@lynstack/gom-react/icons/mail";
import { MoonIcon } from "@lynstack/gom-react/icons/moon";
import { PlusIcon } from "@lynstack/gom-react/icons/plus";
import type { ReactNode } from "react";
import { UploadIcon } from "@lynstack/gom-react/icons/upload";
import { useState } from "react";

/** What your app does with a command. Here it only says that it is done. */
type Run = (done: string) => void;

/** The commands of a project. The last one says why it cannot be used yet. */
function projectOf(run: Run): CommandPaletteItemGroup {
  return {
    items: [
      {
        icon: <PlusIcon />,
        label: "Create a project",
        onSelect: (): void => {
          run("Project created");
        },
        shortcut: ["⌘", "N"],
        value: "create",
      },
      {
        icon: <UploadIcon />,
        keywords: ["upload"],
        label: "Import a file",
        onSelect: (): void => {
          run("File imported");
        },
        value: "import",
      },
      {
        description: "Only the owner can",
        disabled: true,
        icon: <MailIcon />,
        label: "Invite a person",
        onSelect: (): void => {
          run("Person invited");
        },
        value: "invite",
      },
    ],
    label: "Project",
  };
}

/** The commands of the look of the app. */
function appearanceOf(run: Run): CommandPaletteItemGroup {
  return {
    items: [
      {
        icon: <MoonIcon />,
        keywords: ["theme", "night"],
        label: "Switch to dark mode",
        onSelect: (): void => {
          run("Dark mode is on");
        },
        value: "dark",
      },
    ],
    label: "Appearance",
  };
}

/** The keys of the list, for those who can see them: a screen reader already says how the input works. */
function keys(): ReactNode {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      <KbdGroup>
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
      </KbdGroup>
      to move
      <Kbd className="ms-2">Enter</Kbd>
      to run
    </span>
  );
}

/** The commands of an app, in two groups. A keyword finds one by another word: "theme" finds dark mode. */
function CommandPaletteCommands(): ReactNode {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Run a command
      </Button>
      <output className="text-sm text-muted-foreground">{done}</output>
      <CommandPalette
        closeLabel="Close"
        emptyText="No command found"
        footer={keys()}
        items={[projectOf(setDone), appearanceOf(setDone)]}
        label="Run a command"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type a command"
        resultsText={(count: number) => `${count} commands found`}
      />
    </div>
  );
}

export { CommandPaletteCommands };
