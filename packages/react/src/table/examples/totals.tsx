import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";

/** What was paid for in the month, and how much. */
const COSTS = [
  ["Rent", "$1,850.00"],
  ["Electricity", "$214.10"],
  ["Coffee", "$96.00"],
] as const;

/** One row: what it is, which names the row, and its amount. */
function rowOf(item: string, amount: string): ReactNode {
  return (
    <TableRow key={item}>
      <TableHead scope="row">{item}</TableHead>
      <TableCell numeric>{amount}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** Costs with their total: `numeric` is on the head of the column and on each of its cells. */
function TableTotals(): ReactNode {
  return (
    <Table className="w-full" label="Costs in December">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {COSTS.map(([item, amount]): ReactNode => rowOf(item, amount))}
      </TableBody>
      <TableFooter>{rowOf("Total", "$2,160.10")}</TableFooter>
    </Table>
  );
}

export { TableTotals };
