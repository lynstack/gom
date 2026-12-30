"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

const SONGS = 142;
const ON_A_PAGE = 4;

/** The row of one song. */
function rowOf(song: number): ReactNode {
  return (
    <TableRow key={song}>
      <TableHead scope="row">Song {song}</TableHead>
      <TableCell numeric>{song + ON_A_PAGE}:00</TableCell>
    </TableRow>
  );
}

/** The rows of one page: your app asks its server for them. */
function rowsOf(page: number): readonly ReactNode[] {
  const before = (page - 1) * ON_A_PAGE;
  const length = Math.min(ON_A_PAGE, SONGS - before);
  return Array.from({ length }, (_none: unknown, index: number): ReactNode =>
    rowOf(before + index + 1),
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead numeric>Length</TableHead>
    </TableRow>
  );
}

/** A long list in pages: the Pagination asks for a page, and your app renders its rows. */
function TableWithPages(): ReactNode {
  const [page, setPage] = useState(1);
  return (
    <div className="grid w-full gap-3">
      <Table label="Songs" variant="card">
        <TableHeader>{columns()}</TableHeader>
        <TableBody>{rowsOf(page)}</TableBody>
      </Table>
      <Pagination
        className="justify-end"
        label="Pages of songs"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={Math.ceil(SONGS / ON_A_PAGE)}
        pageLabel={(one: number) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { TableWithPages };
