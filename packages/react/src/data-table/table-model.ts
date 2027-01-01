import type {
  DataTablePart,
  DataTableQuery,
} from "@lynstack/gom-core/data-table";
import type { Answer } from "./answer.ts";
import type { Arranging } from "./use-arranging.ts";
import type { RefObject } from "react";
import type { Selecting } from "./use-selecting.ts";
import type { ShownColumns } from "./shown-columns.ts";
import type { TableInput } from "./data-table-props.ts";
import type { TableMenuState } from "./use-table-menu.ts";

/** The classes of every part. */
type Classes = Readonly<Record<DataTablePart, string>>;

/** The elements that the table looks at or gives the focus to. */
interface TableElements {
  /** The button that shows a hidden column again. */
  readonly columnsButton: RefObject<HTMLButtonElement | null>;
  readonly root: RefObject<HTMLDivElement | null>;
  readonly table: RefObject<HTMLTableElement | null>;
  readonly viewport: RefObject<HTMLDivElement | null>;
}

/** All that the parts of a table share: its props, and what it makes of them. */
interface TableModel<Row, Filters extends object> {
  readonly answer: Answer;
  readonly arranging: Arranging<Row>;
  /** They stay the same object while the looks do, so that no row is drawn again. */
  readonly classNames: Classes;
  readonly elements: TableElements;
  /** The `id` of the table, which those of its buttons are made from. */
  readonly id: string;
  /** The id of each row that is shown, in order. */
  readonly ids: readonly string[];
  readonly menu: TableMenuState;
  readonly props: TableInput<Row, Filters>;
  /** What the rows come to, in words: "21–30 of 1,204". */
  readonly rowsSaid: string;
  readonly selecting: Selecting<Filters>;
  readonly shown: ShownColumns<Row>;
  /** Asks for another page, whose top comes into sight where the page has scrolled past it. */
  readonly turnTo: (query: DataTableQuery<Filters>) => void;
  /** Whether only the rows in sight are drawn. */
  readonly virtual: boolean;
}

export type { Classes, TableElements, TableModel };
