import type {
  ComboboxCreate,
  ComboboxEntry,
  ComboboxOption,
} from "./combobox-option.ts";
import { entriesFound, isNamed } from "./combobox-match.ts";
import type { ListCollection } from "@ark-ui/react/combobox";
import { createListCollection } from "@ark-ui/react/combobox";
import { optionsIn } from "#src/shared/option-groups.ts";

/** An option as Ark UI holds it: its value, its label, and whether it can be selected. */
interface Held {
  readonly disabled: boolean;
  readonly label: string;
  readonly value: string;
}

/** What is asked of the options: the text typed, and what the app says of the search. */
interface Asked {
  readonly create: ComboboxCreate | undefined;
  readonly entries: readonly ComboboxEntry[];
  /** Whether the app finds the options itself, so that all of them show. */
  readonly found: boolean;
  readonly loading: boolean;
  /** What the user typed, with no space around it. */
  readonly query: string;
}

/** The rows of the list, in their order. */
interface Rows {
  /** How many options there are, without the row that creates one. */
  readonly count: number;
  /** The label of the row that creates an option, when there is one. */
  readonly created: string | undefined;
  readonly entries: readonly ComboboxEntry[];
}

/** The value of the row that creates an option, which no option of an app has. */
const CREATE = "gom:create";

/** The label of the row that creates an option: none while nothing is typed, while options load, and once an option has that label. */
function createdBy(asked: Asked): string | undefined {
  const { create, entries, loading, query } = asked;
  const known = optionsIn<ComboboxOption>(entries).some(
    (option: ComboboxOption) => isNamed(option, query),
  );
  return query === "" || loading || known ? undefined : create?.label(query);
}

/** The rows that answer `asked`: the options found, and at their end the row that creates one. */
function rowsOf(asked: Asked): Rows {
  const { found, query } = asked;
  const entries = found ? asked.entries : entriesFound(asked.entries, query);
  return {
    count: optionsIn<ComboboxOption>(entries).length,
    created: createdBy(asked),
    entries,
  };
}

/** The value of the first row that can be selected: the one that a text makes active. */
function firstOf(rows: Rows): string | undefined {
  const first = optionsIn<ComboboxOption>(rows.entries).find(
    (option: ComboboxOption) => option.disabled !== true,
  );
  return first?.value ?? (rows.created === undefined ? undefined : CREATE);
}

/** `rows` as Ark UI takes them. */
function collectionOf(rows: Rows): ListCollection<Held> {
  const { created, entries } = rows;
  const options = optionsIn<ComboboxOption>(entries);
  const items: readonly Held[] = options.map((option: ComboboxOption) => ({
    disabled: option.disabled === true,
    label: option.label,
    value: option.value,
  }));
  const last =
    created === undefined
      ? []
      : [{ disabled: false, label: created, value: CREATE }];
  return createListCollection<Held>({ items: [...items, ...last] });
}

export { CREATE, collectionOf, firstOf, rowsOf };
export type { Rows };
