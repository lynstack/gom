"use client";

import { blocksFound, blocksOf } from "./command-match.ts";
import { useEffect, useMemo, useRef } from "react";
import type { Block } from "./command-match.ts";
import type { CommandPaletteItem } from "./command-palette-item.ts";
import type { CommandPaletteProps } from "./command-palette-props.ts";
import { optionsIn } from "#src/shared/option-groups.ts";
import { useQuery } from "#src/shared/typed-query.ts";

/** What a command palette shows while it is open. */
interface PaletteState {
  readonly blocks: readonly Block[];
  /** Every item of the blocks, in the order they are shown. */
  readonly items: readonly CommandPaletteItem[];
  /** Whether the app is fetching items. */
  readonly loading: boolean;
  /** What the user typed, with no space around it. */
  readonly query: string;
  /** The text of the input. */
  readonly text: string;
  /** Takes what the user types. */
  readonly type: (text: string) => void;
}

/** What was typed, dropped when the window leaves the page, or opens again before it has left. */
function useTyped(props: CommandPaletteProps): ReturnType<typeof useQuery> {
  const { onQueryChange, open } = props;
  const typed = useQuery(onQueryChange);
  const drop = useRef<() => void>(undefined);
  useEffect(() => {
    drop.current = (): void => {
      typed.tell();
    };
  });
  useEffect(() => {
    if (open) {
      drop.current?.();
    }
  }, [open]);
  useEffect(
    () => (): void => {
      drop.current?.();
    },
    [],
  );
  return typed;
}

/** What a command palette shows: what is typed, and the items it finds. */
function usePaletteState(props: CommandPaletteProps): PaletteState {
  const { filter, items: entries, loadingText } = props;
  const { tell, typed: text = "" } = useTyped(props);
  const query = text.trim();
  const blocks = useMemo(
    () => (filter === "none" ? blocksOf(entries) : blocksFound(entries, query)),
    [entries, filter, query],
  );
  const items = useMemo(() => optionsIn<CommandPaletteItem>(blocks), [blocks]);
  return {
    blocks,
    items,
    loading: Boolean(loadingText),
    query,
    text,
    type: tell,
  };
}

export { usePaletteState };
export type { PaletteState };
