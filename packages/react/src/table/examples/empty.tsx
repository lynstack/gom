import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** What stands in place of the rows: one cell, as wide as the three columns. */
function none(): ReactNode {
  return (
    <TableRow>
      <TableCell className="text-center" colSpan={3}>
        <p className="py-8 text-muted-foreground">No refunds yet.</p>
      </TableCell>
    </TableRow>
  );
}

/** A table with no rows yet: it says so under the names of its columns. */
function TableEmpty(): ReactNode {
  return (
    <Table className="w-full" label="Refunds" variant="card">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>{none()}</TableBody>
    </Table>
  );
}

export { TableEmpty };
