"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a command palette that its playground sets. */
type Shown = Readonly<{
  emptyText: string;
  label: string;
  loadingText: string;
  open: boolean;
  placeholder: string;
}>;

const OPENS: Shown = {
  emptyText: "No command found",
  label: "Run a command",
  loadingText: "",
  open: false,
  placeholder: "Type a command",
};

function run(): void {
  // An app does here what the command says.
}

const ITEMS = [
  { label: "Create a project", onSelect: run, value: "create" },
  { label: "Import a file", onSelect: run, value: "import" },
  { label: "Switch to dark mode", onSelect: run, value: "dark" },
];

/** What a screen reader says after a search. */
function found(count: number): string {
  return `${count} commands found`;
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  function setOpen(open: boolean): void {
    props.change("open", open);
  }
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
        emptyText={shown.emptyText}
        items={ITEMS}
        label={shown.label}
        loadingText={wordsOf(shown.loadingText)}
        onOpenChange={setOpen}
        open={shown.open}
        placeholder={wordsOf(shown.placeholder)}
        resultsText={found}
      />
    </>
  );
}

/** The playground of CommandPalette: its button, or the control of `open`, opens it with the props that are set. */
function CommandPalettePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'closeLabel="Close"',
        "items={commands}",
        "onOpenChange={setOpen}",
        "resultsText={found}",
      ]}
      opens={OPENS}
      preview={preview}
      tag="CommandPalette"
    />
  );
}

export { CommandPalettePlayground };
