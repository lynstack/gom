import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { FlowingOrders } from "./virtual-data-table-flowing.cases.tsx";
import { ManyOrders } from "./virtual-data-table-many.cases.tsx";
import { VirtualDataTableALog } from "./examples/a-log.tsx";
import { VirtualDataTableHeld } from "./examples/held.tsx";

/** As many orders as an app may hold at once. */
const MANY = 10_000;
/** Fewer orders than the box has room for. */
const FEW = 4;

const cases: Cases = [
  exampleOf("a-log", <VirtualDataTableALog />),
  exampleOf("held", <VirtualDataTableHeld />),
  caseOf("orders", <FlowingOrders />),
  caseOf("many", <ManyOrders count={MANY} label="Mười nghìn đơn hàng" />),
  caseOf(
    "small",
    <ManyOrders count={MANY} label="Đơn hàng, cỡ nhỏ" size="sm" />,
  ),
  caseOf(
    "scrolls",
    <ManyOrders count={MANY} label="Đơn hàng, cuộn ngang" narrow="scroll" />,
  ),
  caseOf("few", <ManyOrders count={FEW} label="Vài đơn hàng" />),
];

export { cases };
