import type {
  DataTableColumn,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";

/** One line of the log of an app. */
interface LogEvent {
  readonly action: string;
  readonly id: string;
  readonly person: string;
  readonly time: string;
}

const PEOPLE = ["Mai Trần", "Jonas Weber", "Ana Costa"];
const ACTIONS = [
  "Signed in",
  "Opened the report",
  "Changed a price",
  "Sent an invoice",
];

const MINUTE_MS = 60_000;
/** How many letters of a time lead to its minute. */
const MINUTE = "2026-12-28T09:30".length;
const LAST = Date.parse("2026-12-28T09:30:00Z");

/** The newest `count` events of the log. */
function eventsOf(count: number): readonly LogEvent[] {
  return Array.from({ length: count }, (_none: unknown, at: number) => ({
    action: ACTIONS[at % ACTIONS.length] ?? "",
    id: `event-${at}`,
    person: PEOPLE[at % PEOPLE.length] ?? "",
    time: new Date(LAST - at * MINUTE_MS)
      .toISOString()
      .slice(0, MINUTE)
      .replace("T", " "),
  }));
}

/** The columns. They are outside the component, so that they are the same array on every render. */
const COLUMNS: readonly DataTableColumn<LogEvent>[] = [
  {
    header: "Action",
    id: "action",
    narrow: "title",
    searchable: true,
    value: (event) => event.action,
  },
  {
    header: "Person",
    id: "person",
    narrow: "meta",
    searchable: true,
    sort: { ascending: "A to Z", descending: "Z to A" },
    value: (event) => event.person,
  },
  {
    header: "Time",
    id: "time",
    narrow: "meta",
    sort: {
      ascending: "Oldest first",
      descending: "Newest first",
      first: "descending",
    },
    value: (event) => event.time,
  },
];

/** What a table asks for when it opens: 40 rows each time. */
const FIRST: DataTableQuery = {
  filters: {},
  page: 1,
  pageSize: 40,
  search: "",
  sort: { column: "time", direction: "descending" },
};

export { COLUMNS, FIRST, eventsOf };
export type { LogEvent };
