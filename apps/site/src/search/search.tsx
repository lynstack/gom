"use client";

import { SHORTCUT, isShortcut } from "@/search/shortcut.ts";
import { useEffect, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { Kbd } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";
import { SearchPalette } from "@/search/search-palette.tsx";
import { searchIcon } from "@/chrome/icons.tsx";

/** The keys of the shortcut, as each kind of machine names it: the document says which kind it is on. */
function shortcut(): ReactNode {
  return (
    <span aria-hidden="true" className="flex gap-1">
      <Kbd className="not-in-data-apple:hidden">⌘</Kbd>
      <Kbd className="in-data-apple:hidden">Ctrl</Kbd>
      <Kbd>K</Kbd>
    </span>
  );
}

/** What opens the search where the header has room: a button that says so, and names its shortcut. */
function wideOpener(open: () => void): ReactNode {
  return (
    <Button
      aria-keyshortcuts={SHORTCUT}
      className="w-44"
      onClick={open}
      size="sm"
      variant="outline"
    >
      {searchIcon()}
      <span className="flex-1 text-start font-normal">Search</span>
      {shortcut()}
    </Button>
  );
}

/** What opens the search where the header has no room: a button of the icon alone. */
function narrowOpener(open: () => void): ReactNode {
  return (
    <IconButton
      aria-keyshortcuts={SHORTCUT}
      label="Search"
      onClick={open}
      size="sm"
    >
      {searchIcon()}
    </IconButton>
  );
}

/** What opens the search: one of two buttons, by the room that the header has. */
function openers(open: () => void): ReactNode {
  return (
    <>
      <span className="hidden lg:block">{wideOpener(open)}</span>
      <span className="lg:hidden">{narrowOpener(open)}</span>
    </>
  );
}

/**
 * The search of the site, in its header: a button, and the shortcut
 * Command or Control with K, open the palette of the pages and their
 * headings.
 */
function Search(props: {
  /** Where the site serves the index of the search. */
  readonly index: string;
}): ReactNode {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function heard(event: KeyboardEvent): void {
      if (isShortcut(event)) {
        event.preventDefault();
        setOpen(true);
      }
    }
    globalThis.addEventListener("keydown", heard);
    return (): void => {
      globalThis.removeEventListener("keydown", heard);
    };
  }, []);

  return (
    <>
      {openers(() => {
        setOpen(true);
      })}
      <SearchPalette index={props.index} onOpenChange={setOpen} open={open} />
    </>
  );
}

export { Search };
