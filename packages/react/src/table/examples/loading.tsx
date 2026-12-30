import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** How wide the name of each client is, so that the rows look like rows. */
const WIDTHS = ["w-24", "w-20", "w-28"] as const;

/** A row that is loading: a placeholder in each cell, as tall as the text that replaces it. */
function rowOf(width: string): ReactNode {
  const amount = <Skeleton className="ms-auto w-16" />;
  return (
    <TableRow key={width}>
      <TableCell>
        <Skeleton className={width} />
      </TableCell>
      <TableCell numeric>{amount}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** A table that is loading: the names of its columns are known, and its rows are not. */
function TableLoading(): ReactNode {
  return (
    <div aria-busy="true" className="w-full">
      <p className="sr-only">Loading the payments…</p>
      <Table label="Payments" variant="card">
        <TableHeader>{columns()}</TableHeader>
        <TableBody>
          {WIDTHS.map((width: string): ReactNode => rowOf(width))}
        </TableBody>
      </Table>
    </div>
  );
}

export { TableLoading };
