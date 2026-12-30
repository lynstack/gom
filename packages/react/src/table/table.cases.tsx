import { caseOf, exampleOf } from "#src/shared/cases.ts";
import {
  costsIn,
  noHeader,
  stackedAccents,
  wide,
  wideWithButtons,
} from "./table-states.cases.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { TableEmpty } from "./examples/empty.tsx";
import { TableInvoices } from "./examples/invoices.tsx";
import { TableLoading } from "./examples/loading.tsx";
import { TableNumbersAtTheStart } from "./examples/numbers-at-the-start.tsx";
import { TableStickyHeader } from "./examples/sticky-header.tsx";
import { TableTotals } from "./examples/totals.tsx";
import { TableWithPages } from "./examples/with-pages.tsx";

const cases: Cases = [
  exampleOf("invoices", <TableInvoices />),
  exampleOf("totals", <TableTotals />),
  exampleOf("numbers-at-the-start", <TableNumbersAtTheStart />),
  exampleOf("sticky-header", <TableStickyHeader />),
  exampleOf("with-pages", <TableWithPages />),
  exampleOf("loading", <TableLoading />),
  exampleOf("empty", <TableEmpty />),
  caseOf("plain", costsIn({ label: "Chi phí, để trơn" })),
  caseOf("plain-small", costsIn({ label: "Chi phí, dòng thấp", size: "sm" })),
  caseOf("card", costsIn({ label: "Chi phí, trong thẻ", variant: "card" })),
  caseOf(
    "label-hidden",
    costsIn({ label: "Chi phí, tên ẩn", labelHidden: true, variant: "card" }),
  ),
  caseOf(
    "tall",
    costsIn({
      className: "max-h-40",
      label: "Chi phí, cao có hạn",
      labelHidden: true,
      variant: "card",
    }),
  ),
  caseOf("wide", wide),
  caseOf("wide-with-buttons", wideWithButtons),
  caseOf("no-header", noHeader),
  caseOf("stacked-accents", stackedAccents),
];

export { cases };
