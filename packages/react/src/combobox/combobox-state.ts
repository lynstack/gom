"use client";

import { CREATE, rowsOf } from "./combobox-rows.ts";
import { useMemo, useState } from "react";
import type { ComboboxOption } from "./combobox-option.ts";
import type { ComboboxSharedProps } from "./combobox-props.ts";
import type { Query } from "#src/shared/typed-query.ts";
import type { Rows } from "./combobox-rows.ts";
import type { WholeText } from "./whole-text.ts";
import { optionsIn } from "#src/shared/option-groups.ts";
import { useHeld } from "./combobox-held.ts";
import { useQuery } from "#src/shared/typed-query.ts";

/** What a Combobox and a MultiCombobox hand to the body they share: their values as a list, whichever they hold. */
interface ComboboxCore {
  readonly field: ComboboxSharedProps;
  /** Tells the app the values, once the user selects or removes one. */
  readonly onValues: (values: readonly string[]) => void;
  /** The name of the button that removes a value: what a combobox of several values has, and one of one value has not. */
  readonly removeLabel: ((label: string) => string) | undefined;
  readonly values: readonly string[];
}

/** What the user does with a combobox. */
interface ComboboxActs {
  /** Selects nothing. */
  readonly clear: () => void;
  /** Takes the values that Ark UI selects, or creates the option that the user asks for. */
  readonly pick: (values: readonly string[]) => void;
  /** Opens the list, or closes it and drops what was typed. With `kept`, the selected option stays though the text was emptied. */
  readonly show: (open: boolean, kept: boolean) => void;
  /** Takes what the user types. */
  readonly type: (text: string) => void;
}

/** What a combobox shows, and what the user does with it. */
interface ComboboxState extends ComboboxActs {
  /** The selected options, in the order they were selected. */
  readonly held: readonly ComboboxOption[];
  readonly open: boolean;
  /** What the user typed, with no space around it. */
  readonly query: string;
  readonly rows: Rows;
  /** The text of the input: what is typed, or the label of the selected option. */
  readonly text: string;
  /** Whether the user typed, so that the text is no option's label. */
  readonly typing: boolean;
}

/** What holds the state that a combobox changes. */
interface Means {
  readonly setOpen: (open: boolean) => void;
  readonly typed: Query;
  readonly whole: WholeText;
}

/** The rows of the list for what is typed. */
function useRows(field: ComboboxSharedProps, query: string): Rows {
  const { create, filter, options } = field;
  const loading = Boolean(field.loadingText);
  return useMemo(
    () =>
      rowsOf({
        create,
        entries: options,
        found: filter === "none",
        loading,
        query,
      }),
    [create, filter, loading, options, query],
  );
}

/** What the user does with a combobox, as it changes what is typed and what the app holds. */
function actsOf(core: ComboboxCore, means: Means): ComboboxActs {
  const { field, onValues, values } = core;
  const { setOpen, typed, whole } = means;
  const single = core.removeLabel === undefined;

  function clear(): void {
    onValues([]);
    typed.tell();
  }

  return {
    clear,
    pick: (next: readonly string[]): void => {
      if (next.includes(CREATE)) {
        field.create?.onCreate((typed.latest() ?? "").trim());
      } else {
        onValues(next);
      }
      typed.tell();
    },
    show: (open: boolean, kept: boolean): void => {
      setOpen(open);
      if (open) {
        return;
      }
      const emptied = typed.latest() === "" && Boolean(field.clearLabel);
      if (single && emptied && !kept && values.length > 0) {
        clear();
      }
      typed.tell();
      if (single) {
        whole.select();
      }
    },
    type: (text: string): void => {
      whole.leave();
      typed.tell(text);
    },
  };
}

/** Whether the list is open, and what opens it. It closes once the combobox becomes busy or disabled. */
function useOpen(
  field: ComboboxSharedProps,
): readonly [boolean, (open: boolean) => void] {
  const [open, setOpen] = useState(false);
  const still = field.busy === true || field.disabled === true;
  if (open && still) {
    setOpen(false);
  }
  return [open && !still, setOpen];
}

/** The selected options, which stay known when a search leaves them out. */
function useSelected(core: ComboboxCore): readonly ComboboxOption[] {
  const { options: entries } = core.field;
  const options = useMemo(() => optionsIn<ComboboxOption>(entries), [entries]);
  return useHeld(options, core.values);
}

/**
 * What a combobox shows and does: the options found for what is typed,
 * the selected ones, and whether its list is open. It holds the text of
 * the input itself, so that a value that the app changes, or an option
 * that a search leaves out, never empties it.
 */
function useComboboxState(core: ComboboxCore, whole: WholeText): ComboboxState {
  const { field } = core;
  const [open, setOpen] = useOpen(field);
  const typed = useQuery(field.onQueryChange);
  const held = useSelected(core);
  const query = (typed.typed ?? "").trim();
  const rows = useRows(field, query);
  const label = core.removeLabel === undefined ? held[0]?.label : undefined;
  return {
    ...actsOf(core, { setOpen, typed, whole }),
    held,
    open,
    query,
    rows,
    text: typed.typed ?? label ?? "",
    typing: typed.typed !== undefined,
  };
}

export { useComboboxState };
export type { ComboboxCore, ComboboxState };
