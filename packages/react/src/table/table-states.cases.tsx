import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import type { TableProps } from "@lynstack/gom-react/table";

/** How a case looks, and its name, which tells it from the others on the page of every case. */
type Look = Omit<TableProps, "children" | "ref">;

/** The names of columns of words, each as wide as `className` asks. */
function columnsOf(names: readonly string[], className?: string): ReactNode {
  return (
    <TableRow>
      {names.map((name: string) => (
        <TableHead className={className} key={name}>
          {name}
        </TableHead>
      ))}
    </TableRow>
  );
}

/** A row that its first word names, with what it says in the other columns. */
function rowOf(name: string, ...cells: readonly ReactNode[]): ReactNode {
  return (
    <TableRow key={name}>
      <TableHead scope="row">{name}</TableHead>
      {cells.map((cell: ReactNode, index: number) => (
        <TableCell key={`${name} ${String(index)}`}>{cell}</TableCell>
      ))}
    </TableRow>
  );
}

/** A cost, with a note and its amount. */
function costOf(item: string, note: string, amount: string): ReactNode {
  return (
    <TableRow>
      <TableHead scope="row">{item}</TableHead>
      <TableCell>{note}</TableCell>
      <TableCell numeric>{amount}</TableCell>
    </TableRow>
  );
}

/** The names of the columns of the costs. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Khoản</TableHead>
      <TableHead>Ghi chú</TableHead>
      <TableHead numeric>Số tiền</TableHead>
    </TableRow>
  );
}

/** The total of the costs, whose name spans two columns. */
function total(): ReactNode {
  return (
    <TableRow>
      <TableHead colSpan={2} scope="row">
        Tổng
      </TableHead>
      <TableCell numeric>19.460.000 ₫</TableCell>
    </TableRow>
  );
}

/** The costs of a month, with their total, in the look that a case gives. */
function costsIn(look: Look): ReactNode {
  return (
    <Table
      className={look.className}
      label={look.label}
      labelHidden={look.labelHidden}
      size={look.size}
      variant={look.variant}
    >
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {costOf("Thuê nhà", "Tầng 3", "18.500.000 ₫")}
        {costOf("Cà phê", "Như mọi tháng", "960.000 ₫")}
      </TableBody>
      <TableFooter>{total()}</TableFooter>
    </Table>
  );
}

/** Two devices in a table 288 px wide, narrower than its columns, with `action` in the last cell of each. */
function devicesWith(label: string, action: ReactNode): ReactNode {
  return (
    <Table className="w-72" label={label} variant="card">
      <TableHeader>
        {columnsOf(["Thiết bị", "Lần cuối", "Truy cập"], "min-w-40")}
      </TableHeader>
      <TableBody>
        {rowOf("Máy tính", "Hôm qua", action)}
        {rowOf("Điện thoại", "Hôm nay", action)}
      </TableBody>
    </Table>
  );
}

/** A table that scrolls sideways and holds no control. */
const wide: ReactNode = devicesWith("Thiết bị đã vào", "Chỉ xem");

/** A table that scrolls sideways and holds buttons. */
const wideWithButtons: ReactNode = devicesWith(
  "Thiết bị đang vào",
  <Button size="sm">Thu hồi</Button>,
);

/** A table with no names of columns, whose rows alone are named. */
const noHeader: ReactNode = (
  <Table label="Bản ghi" variant="card">
    <TableBody>
      {rowOf("Độ dài", "12 phút")}
      {rowOf("Dung lượng", "48 MB")}
    </TableBody>
  </Table>
);

/** Words whose accents stand above and below their letters, in each part that has words. */
const stackedAccents: ReactNode = (
  <Table label="ẤN PHẨM ĐỄ ĐỌC" size="sm" variant="card">
    <TableHeader>{columnsOf(["NGƯỜI ẤY", "GHI CHỄM CHỆ"])}</TableHeader>
    <TableBody>
      {rowOf("Ấu Ễnh", "Mỗi chữ tự giữ dấu của nó, kể cả khi xuống dòng")}
    </TableBody>
  </Table>
);

export { costsIn, noHeader, stackedAccents, wide, wideWithButtons };
