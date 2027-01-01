import {
  arranged,
  busy,
  cursors,
  empty,
  failed,
  held,
  loading,
  pastTheLast,
  scrolls,
  selected,
  served,
  small,
  stale,
} from "./data-table-states.cases.tsx";
import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { DataTableAFewRows } from "./examples/a-few-rows.tsx";
import { DataTableAShop } from "./examples/a-shop.tsx";
import { DataTableArranging } from "./examples/arranging.tsx";
import { DataTableCursorsOfAServer } from "./examples/cursors-of-a-server.tsx";
import { DataTableFilters } from "./examples/filters.tsx";
import { DataTableFromAServer } from "./examples/from-a-server.tsx";
import { DataTableInANarrowPlace } from "./examples/in-a-narrow-place.tsx";
import { DataTableSelecting } from "./examples/selecting.tsx";

const cases: Cases = [
  exampleOf("a-shop", <DataTableAShop />),
  exampleOf("from-a-server", <DataTableFromAServer />),
  exampleOf("selecting", <DataTableSelecting />),
  exampleOf("filters", <DataTableFilters />),
  exampleOf("arranging", <DataTableArranging />),
  exampleOf("cursors-of-a-server", <DataTableCursorsOfAServer />),
  exampleOf("in-a-narrow-place", <DataTableInANarrowPlace />),
  exampleOf("a-few-rows", <DataTableAFewRows />),
  caseOf("orders", held),
  caseOf("small", small),
  caseOf("selected", selected),
  caseOf("arranged", arranged),
  caseOf("scrolls", scrolls),
  caseOf("server", served),
  caseOf("loading", loading),
  caseOf("busy", busy),
  caseOf("failed", failed),
  caseOf("stale", stale),
  caseOf("empty", empty),
  caseOf("past-the-last", pastTheLast),
  caseOf("cursors", cursors),
];

export { cases };
