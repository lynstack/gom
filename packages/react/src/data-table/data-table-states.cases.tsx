import { AnsweredOrders, FEW, ROWS } from "./data-table-answers.cases.tsx";
import { FIRST, HeldOrders } from "./data-table-held.cases.tsx";
import type { ReactNode } from "react";
import { ServedOrders } from "./data-table-server.cases.tsx";

/** A page past the last, whose orders are gone. */
const PAST = { ...FIRST, page: 3, pageSize: FEW };

/** The orders that are selected in a case, one of them on another page. */
const SELECTED = ["DH-2401", "DH-2408", "DH-2402"];

/** Everything that the user can do, on rows that the app holds. */
const held: ReactNode = <HeldOrders label="Đơn hàng" />;

/** Every row 37 px tall. */
const small: ReactNode = <HeldOrders label="Đơn hàng, cỡ nhỏ" size="sm" />;

/** Three orders are selected, one of them on another page. */
const selected: ReactNode = (
  <HeldOrders label="Đơn hàng, đã chọn" selected={SELECTED} />
);

/** The user has hidden, pinned and widened columns. */
const arranged: ReactNode = (
  <HeldOrders
    label="Đơn hàng, đã sắp cột"
    layout={{
      hidden: ["item"],
      pinned: { end: ["amount"], start: ["who"] },
      widths: { city: 260, status: 180, who: 240 },
    }}
  />
);

/** A table in a narrow place too. */
const scrolls: ReactNode = (
  <HeldOrders label="Đơn hàng, cuộn ngang" narrow="scroll" />
);

/** A server that says how often it was asked. */
const served: ReactNode = <ServedOrders />;

/** Before the first answer. */
const loading: ReactNode = <AnsweredOrders label="Đơn hàng, đang tải" />;

/** The next answer is on its way. */
const busy: ReactNode = (
  <AnsweredOrders
    busy
    label="Đơn hàng, đang tải lại"
    rowCount={124}
    rows={ROWS}
  />
);

/** The first answer failed. */
const failed: ReactNode = (
  <AnsweredOrders
    error="Máy chủ không trả lời."
    label="Đơn hàng, không tải được"
  />
);

/** The next answer failed, and the last one stays. */
const stale: ReactNode = (
  <AnsweredOrders
    error="Chưa tải lại được. Đây là các đơn của lần trước."
    label="Đơn hàng, của lần trước"
    rowCount={124}
    rows={ROWS}
  />
);

/** No order at all. */
const empty: ReactNode = (
  <AnsweredOrders label="Đơn hàng, chưa có" rowCount={0} rows={[]} />
);

/** A page that is gone. */
const pastTheLast: ReactNode = (
  <AnsweredOrders
    label="Đơn hàng, quá trang cuối"
    query={PAST}
    rowCount={FEW}
    rows={[]}
  />
);

/** The first page of a server that does not count. */
const cursors: ReactNode = (
  <AnsweredOrders
    label="Đơn hàng, theo con trỏ"
    pages={{ next: "c2" }}
    rows={ROWS}
  />
);

export {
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
};
