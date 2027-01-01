import type {
  DataTableRange,
  DataTableSide,
  DataTableWords,
} from "@lynstack/gom-react/data-table";

/** A whole number, as Vietnamese writes it. */
function numberOf(value: number): string {
  return new Intl.NumberFormat("vi").format(value);
}

/** The side that a column is pinned to, in words. */
function pinnedSaid(column: string, side: DataTableSide | undefined): string {
  if (side === undefined) {
    return `Đã bỏ ghim cột ${column}`;
  }
  return `Đã ghim cột ${column} bên ${side === "start" ? "trái" : "phải"}`;
}

/** How many of all the rows that match are selected, in words. */
function allSaid(
  count: number | undefined,
  rowCount: number | undefined,
): string {
  if (count === undefined || rowCount === undefined) {
    return "Mọi đơn khớp";
  }
  return count === rowCount
    ? `Cả ${numberOf(rowCount)} đơn khớp`
    : `${numberOf(count)} trong ${numberOf(rowCount)} đơn khớp`;
}

/** The rows of a page, in words. */
function rangeSaid({ from, rowCount, to }: DataTableRange): string {
  const rows = `${numberOf(from)}–${numberOf(to)}`;
  return rowCount === undefined ? rows : `${rows} trong ${numberOf(rowCount)}`;
}

/** Every word of the table of orders, in Vietnamese. */
const WORDS: DataTableWords = {
  actions: "Thao tác",
  clear: "Bỏ chọn",
  columnMenu: (column: string) => `Tùy chọn cột ${column}`,
  columnPinned: pinnedSaid,
  columnWidth: (column: string, width: number) =>
    `Cột ${column} rộng ${width} px`,
  columns: "Cột",
  failed: "Không tải được đơn hàng",
  fit: "Vừa nội dung",
  hide: "Ẩn cột",
  lastPage: "Về trang cuối",
  narrower: "Hẹp hơn",
  next: "Trang sau",
  noRows: "Không có đơn nào",
  page: (page: number) => `Trang ${numberOf(page)}`,
  pageGone: "Trang này không còn đơn nào",
  pageSize: (rows: number) => `${rows} mỗi trang`,
  pageSizes: "Số đơn mỗi trang",
  pages: (table: string) => `Các trang của ${table}`,
  pin: "Ghim cột",
  pinEnd: "Bên phải",
  pinNone: "Không ghim",
  pinStart: "Bên trái",
  previous: "Trang trước",
  range: rangeSaid,
  resetColumns: "Đặt lại cột",
  retry: "Thử lại",
  rowActions: (row: string) => `Thao tác với ${row}`,
  search: "Tìm đơn",
  searchPlaceholder: "Tìm khách, mã đơn, món…",
  selectAll: (rowCount: number | undefined) =>
    rowCount === undefined
      ? "Chọn mọi đơn khớp"
      : `Chọn cả ${numberOf(rowCount)}`,
  selectPage: "Chọn cả trang",
  selectRow: (row: string) => `Chọn ${row}`,
  selected: (count: number, elsewhere: number) =>
    elsewhere === 0
      ? `${numberOf(count)} đã chọn`
      : `${numberOf(count)} đã chọn, ${numberOf(elsewhere)} ở trang khác`,
  selectedAll: allSaid,
  selection: "Hàng đã chọn",
  sort: "Sắp xếp",
  wider: "Rộng hơn",
};

export { WORDS };
