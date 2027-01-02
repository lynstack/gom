"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { TableSize, TableVariant } from "@lynstack/gom-react/table";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a table that its playground sets. */
type Shown = Readonly<{
  label: string;
  labelHidden: boolean;
  size: TableSize;
  variant: TableVariant;
}>;

const OPENS: Shown = {
  label: "Invoices",
  labelHidden: false,
  size: "md",
  variant: "card",
};

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** The row of an invoice, which its client names. */
function rowOf(client: string, amount: string): ReactNode {
  return (
    <TableRow>
      <TableHead scope="row">{client}</TableHead>
      <TableCell numeric>{amount}</TableCell>
    </TableRow>
  );
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, labelHidden, size, variant } = props.shown;
  return (
    <Table
      className="w-full max-w-md"
      label={label}
      labelHidden={labelHidden}
      size={size}
      variant={variant}
    >
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {rowOf("Northwind", "$1,250.00")}
        {rowOf("Blue Heron Books", "$84.50")}
      </TableBody>
    </Table>
  );
}

/** The playground of Table. */
function TablePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Table"
    />
  );
}

export { TablePlayground };
