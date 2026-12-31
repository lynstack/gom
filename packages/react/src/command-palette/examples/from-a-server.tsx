"use client";

import { useEffect, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";

/** What a server holds, for this example. */
const NOTES: readonly CommandPaletteItem[] = [
  { href: "#budget", label: "Budget for the spring", value: "budget" },
  {
    href: "#interviews",
    label: "Interviews, first round",
    value: "interviews",
  },
  { href: "#launch", label: "Launch checklist", value: "launch" },
  { href: "#retrospective", label: "Spring retrospective", value: "retro" },
];

/** How long this server takes to answer, in ms. */
const ANSWERS_AFTER = 600;

/** The notes that the server found, and the text they answer. */
interface Found {
  readonly notes: readonly CommandPaletteItem[];
  readonly text: string;
}

/** The notes that a server finds for `text`, or nothing while it searches. In your app: a `fetch`, with an AbortController to cancel it. */
function useNotes(text: string): readonly CommandPaletteItem[] | undefined {
  const [found, setFound] = useState<Found>({ notes: [], text: "" });
  useEffect(() => {
    const wait = setTimeout(() => {
      const notes = NOTES.filter((note: CommandPaletteItem) =>
        note.label.toLowerCase().includes(text.trim().toLowerCase()),
      );
      setFound({ notes: text === "" ? [] : notes, text });
    }, ANSWERS_AFTER);
    return (): void => {
      clearTimeout(wait);
    };
  }, [text]);
  return found.text === text || text === "" ? found.notes : undefined;
}

/** A search on a server: `filter="none"` shows what your app passes, in its order, and `loadingText` says that a search is in progress. */
function CommandPaletteFromAServer(): ReactNode {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const notes = useNotes(text);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Find a note
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText={text === "" ? "Type a word of a note" : "No note found"}
        filter="none"
        items={notes ?? []}
        label="Find a note"
        loadingText={notes === undefined ? "Searching…" : undefined}
        onOpenChange={setOpen}
        onQueryChange={setText}
        open={open}
        placeholder="Search the notes"
        resultsText={(count: number) => `${count} notes found`}
      />
    </>
  );
}

export { CommandPaletteFromAServer };
