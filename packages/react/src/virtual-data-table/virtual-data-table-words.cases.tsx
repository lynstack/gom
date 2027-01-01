import type { VirtualDataTableWords } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "#src/data-table/data-table-words.cases.tsx";

/** Every word of a table of orders that flows on, in Vietnamese. */
const FLOWING_WORDS: VirtualDataTableWords = {
  ...WORDS,
  loadingMore: "Đang tải thêm…",
  moreFailed: "Không tải thêm được.",
  selectPage: "Chọn các đơn đã tải",
  total: (rowCount: number | undefined) =>
    rowCount === undefined
      ? "Chưa rõ bao nhiêu đơn"
      : `${new Intl.NumberFormat("vi").format(rowCount)} đơn`,
};

export { FLOWING_WORDS };
