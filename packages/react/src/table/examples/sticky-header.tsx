import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";

/** Each city, and how far its time is from UTC. */
const CITIES = [
  ["Amsterdam", "+1"],
  ["Bangkok", "+7"],
  ["Cairo", "+2"],
  ["Da Nang", "+7"],
  ["Edinburgh", "0"],
  ["Fukuoka", "+9"],
  ["Geneva", "+1"],
  ["Helsinki", "+2"],
  ["Istanbul", "+3"],
  ["Jakarta", "+7"],
] as const;

/** The row of one city. */
function rowOf(city: string, offset: string): ReactNode {
  return (
    <TableRow key={city}>
      <TableHead scope="row">{city}</TableHead>
      <TableCell numeric>{offset}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>City</TableHead>
      <TableHead numeric>Hours from UTC</TableHead>
    </TableRow>
  );
}

/** A card with a greatest height: its rows scroll, and the names of the columns stay in sight. */
function TableStickyHeader(): ReactNode {
  return (
    <Table
      className="max-h-60 w-full"
      label="Time zones"
      labelHidden
      size="sm"
      variant="card"
    >
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {CITIES.map(([city, offset]): ReactNode => rowOf(city, offset))}
      </TableBody>
    </Table>
  );
}

export { TableStickyHeader };
