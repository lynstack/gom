import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** An invoice, as your app has it. */
interface Invoice {
  readonly amount: string;
  readonly client: string;
  readonly id: string;
  readonly paid: boolean;
}

const INVOICES: readonly Invoice[] = [
  { amount: "$1,250.00", client: "Northwind", id: "INV-104", paid: true },
  { amount: "$84.50", client: "Blue Heron Books", id: "INV-103", paid: false },
  { amount: "$12,400.00", client: "Atelier Lune", id: "INV-102", paid: true },
];

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Number</TableHead>
      <TableHead className="min-w-40">Client</TableHead>
      <TableHead>Status</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** The row of one invoice, which its number names. */
function rowOf(invoice: Invoice): ReactNode {
  const status = invoice.paid ? (
    <Badge variant="success">Paid</Badge>
  ) : (
    <Badge>Sent</Badge>
  );
  return (
    <TableRow key={invoice.id}>
      <TableHead className="whitespace-nowrap" scope="row">
        {invoice.id}
      </TableHead>
      <TableCell>{invoice.client}</TableCell>
      <TableCell>{status}</TableCell>
      <TableCell numeric>{invoice.amount}</TableCell>
    </TableRow>
  );
}

/** Invoices in a card: the amounts line up at the end, so that they compare at a glance. */
function TableInvoices(): ReactNode {
  return (
    <Table className="w-full" label="Invoices" variant="card">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {INVOICES.map((invoice: Invoice): ReactNode => rowOf(invoice))}
      </TableBody>
    </Table>
  );
}

export { TableInvoices };
