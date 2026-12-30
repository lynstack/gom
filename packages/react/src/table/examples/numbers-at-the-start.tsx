import {
  Table,
  TableBody,
  TableCell,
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

/** One row, whose amount starts where words do. */
function rowOf(item: string, amount: string): ReactNode {
  return (
    <TableRow key={item}>
      <TableHead scope="row">{item}</TableHead>
      <TableCell>{amount}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead>Amount</TableHead>
    </TableRow>
  );
}

/** What not to do: with no `numeric` the amounts start at one edge, and none looks larger than another. */
function TableNumbersAtTheStart(): ReactNode {
  return (
    <Table className="w-full" label="Costs in November">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {COSTS.map(([item, amount]): ReactNode => rowOf(item, amount))}
      </TableBody>
    </Table>
  );
}

export { TableNumbersAtTheStart };
